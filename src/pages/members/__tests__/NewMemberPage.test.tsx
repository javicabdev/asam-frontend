import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { createApolloTestClient, type RecordedOperation } from '@/test/apolloTestClient'
import { useAuthStore } from '@/stores/authStore'
import { NewMemberPage } from '../NewMemberPage'

const navigate = vi.fn()
let formData: Record<string, unknown>

vi.mock('react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-router')>()),
  useNavigate: () => navigate,
}))

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, options?: Record<string, unknown>) =>
      options ? `${key} ${JSON.stringify(options)}` : key,
    i18n: { language: 'es' },
  }),
}))

// The real form has its own validation; here only what the page does with
// the submitted data matters.
vi.mock('@/features/members/components/MemberForm', () => ({
  MemberForm: ({ onSubmit }: { onSubmit: (data: Record<string, unknown>) => void }) => (
    <button onClick={() => onSubmit(formData)}>submit form</button>
  ),
}))

const individual = {
  numero_socio: 'B00007',
  tipo_membresia: 'INDIVIDUAL',
  nombre: 'Awa',
  apellidos: 'Diop',
  calle_numero_piso: 'Carrer Major 1',
  codigo_postal: '08201',
  poblacion: 'Sabadell',
  provincia: 'Barcelona',
  pais: '',
  fecha_alta: '2026-03-01T10:00:00Z',
  fecha_nacimiento: '1980-05-20',
  document_type: 'NIE',
  documento_identidad: 'X1234567L',
  correo_electronico: '',
  profesion: '',
  nacionalidad: 'Senegal',
  observaciones: '',
  telefonos: [{ numero_telefono: '600111222' }],
  familyMembers: [],
}

const family = {
  ...individual,
  numero_socio: 'A00003',
  tipo_membresia: 'FAMILY',
  esposo_document_type: 'NIE',
  esposa_nombre: 'Fatou',
  esposa_apellidos: 'Ndiaye',
  esposa_fecha_nacimiento: null,
  familyMembers: [{ nombre: 'Moussa', apellidos: 'Diop', fecha_nacimiento: '2015-09-01' }],
}

const signInAs = (role: 'admin' | 'user') =>
  useAuthStore.setState({
    isAuthenticated: true,
    user: { id: '1', username: 'tester', role, isActive: true, emailVerified: true },
  })

const renderPage = (respond: (operation: RecordedOperation) => object | Error) => {
  const apollo = createApolloTestClient(respond)
  const Providers = apollo.wrapper
  render(
    <Providers>
      <MemoryRouter>
        <NewMemberPage />
      </MemoryRouter>
    </Providers>
  )
  return apollo
}

const submit = () => userEvent.click(screen.getByRole('button', { name: 'submit form' }))

describe('NewMemberPage', () => {
  beforeEach(() => {
    navigate.mockReset()
    signInAs('admin')
    formData = individual
    vi.spyOn(console, 'log').mockImplementation(() => undefined)
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    vi.spyOn(console, 'warn').mockImplementation(() => undefined)
  })

  it('creates an individual member and goes to the initial payment', async () => {
    const { variablesOf } = renderPage(() => ({
      data: { createMember: { __typename: 'Member', miembro_id: '77' } },
    }))

    await submit()

    await vi.waitFor(() => expect(navigate).toHaveBeenCalledWith('/payments/initial/77'))
    expect(variablesOf('CreateMember')).toEqual({
      input: expect.objectContaining({
        numero_socio: 'B00007',
        tipo_membresia: 'INDIVIDUAL',
        nombre: 'Awa',
        apellidos: 'Diop',
        pais: 'España',
        fecha_alta: '2026-03-01T10:00:00Z',
        fecha_nacimiento: '1980-05-20T00:00:00Z',
        documento_identidad: 'X1234567L',
        correo_electronico: null,
        telefonos: [{ numero_telefono: '600111222' }],
      }) as unknown,
    })
  })

  it('creates a family in a single request and goes to the initial payment of its main member', async () => {
    formData = family
    const { variablesOf, operations } = renderPage(() => ({
      data: {
        createFamily: {
          __typename: 'Family',
          id: '5',
          numero_socio: 'A00003',
          miembro_origen: { __typename: 'Member', miembro_id: '88' },
        },
      },
    }))

    await submit()

    await vi.waitFor(() => expect(navigate).toHaveBeenCalledWith('/payments/initial/88'))
    expect(operations.map((operation) => operation.operationName)).toEqual(['CreateFamily'])
    expect(variablesOf('CreateFamily')).toEqual({
      input: expect.objectContaining({
        numero_socio: 'A00003',
        esposo_nombre: 'Awa',
        esposo_apellidos: 'Diop',
        esposo_fecha_nacimiento: '1980-05-20T00:00:00Z',
        esposa_nombre: 'Fatou',
        esposa_apellidos: 'Ndiaye',
        direccion: 'Carrer Major 1',
        familiares: [
          expect.objectContaining({
            nombre: 'Moussa',
            apellidos: 'Diop',
            fecha_nacimiento: '2015-09-01T00:00:00Z',
            parentesco: 'HIJO',
          }),
        ],
      }) as unknown,
    })
  })

  it('looks the main member up by number when the backend does not return it', async () => {
    formData = family
    renderPage(({ operationName }) =>
      operationName === 'CreateFamily'
        ? {
            data: {
              createFamily: { __typename: 'Family', id: '5', numero_socio: 'A00003', miembro_origen: null },
            },
          }
        : {
            data: {
              searchMembers: [
                { __typename: 'Member', miembro_id: '90', numero_socio: 'A000030', nombre: 'X', apellidos: 'Y' },
                { __typename: 'Member', miembro_id: '89', numero_socio: 'A00003', nombre: 'Awa', apellidos: 'Diop' },
              ],
            },
          }
    )

    await submit()

    await vi.waitFor(() => expect(navigate).toHaveBeenCalledWith('/payments/initial/89'))
  })

  it('explains which annual fees are missing and does not leave the page', async () => {
    renderPage(() => ({
      errors: [
        {
          message: 'validation failed',
          extensions: { code: 'VALIDATION_ERROR', details: { missing_years: '2025, 2026' } },
        },
      ],
    }))

    await submit()

    expect(
      (await screen.findAllByText(/newMemberPage\.errors\.missingAnnualFeesDetailed.*2025, 2026/)).length
    ).toBeGreaterThan(0)
    expect(navigate).not.toHaveBeenCalled()
  })

  it('explains that the member number is already in use', async () => {
    renderPage(() => ({
      errors: [{ message: 'member number already exists', extensions: { code: 'DUPLICATE_ENTRY' } }],
    }))

    await submit()

    expect((await screen.findAllByText(/newMemberPage\.errors\.duplicateNumber.*B00007/)).length).toBeGreaterThan(0)
    expect(navigate).not.toHaveBeenCalled()
  })

  it('shows a connection error and does not leave the page when the request fails', async () => {
    renderPage(() => new TypeError('Failed to fetch'))

    await submit()

    expect((await screen.findAllByText('newMemberPage.errors.networkError')).length).toBeGreaterThan(0)
    expect(navigate).not.toHaveBeenCalled()
  })

  it('does not show the form to a user who is not an administrator', () => {
    signInAs('user')
    renderPage(() => ({ data: {} }))

    expect(screen.queryByRole('button', { name: 'submit form' })).not.toBeInTheDocument()
    expect(screen.getByText('newMemberPage.errors.noPermissionMessage')).toBeInTheDocument()
  })
})
