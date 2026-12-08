import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export * from './schema'
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ActivityType =
  | 'FAMILY_CREATED'
  | 'MEMBER_DEACTIVATED'
  | 'MEMBER_REGISTERED'
  | 'PAYMENT_RECEIVED'
  | 'TRANSACTION_RECORDED';

export type ChangePasswordInput = {
  currentPassword: string;
  newPassword: string;
};

export type CreateCashFlowInput = {
  amount: number;
  date: string;
  detail: string;
  member_id?: string | null | undefined;
  operation_type: OperationType;
};

export type CreateFamilyInput = {
  codigo_postal?: string | null | undefined;
  direccion?: string | null | undefined;
  esposa_apellidos?: string | null | undefined;
  esposa_correo_electronico?: string | null | undefined;
  esposa_document_type?: DocumentType | null | undefined;
  esposa_documento_identidad?: string | null | undefined;
  esposa_fecha_nacimiento?: string | null | undefined;
  esposa_nombre?: string | null | undefined;
  esposo_apellidos: string;
  esposo_correo_electronico?: string | null | undefined;
  esposo_document_type?: DocumentType | null | undefined;
  esposo_documento_identidad?: string | null | undefined;
  esposo_fecha_nacimiento?: string | null | undefined;
  esposo_nombre: string;
  familiares?: Array<FamiliarInput> | null | undefined;
  miembro_origen_id?: string | null | undefined;
  numero_socio: string;
  pais?: string | null | undefined;
  poblacion?: string | null | undefined;
  provincia?: string | null | undefined;
  telefonos?: Array<TelephoneInput> | null | undefined;
};

export type CreateMemberInput = {
  apellidos: string;
  calle_numero_piso: string;
  codigo_postal: string;
  correo_electronico?: string | null | undefined;
  document_type?: DocumentType | null | undefined;
  documento_identidad?: string | null | undefined;
  fecha_alta?: string | null | undefined;
  fecha_nacimiento?: string | null | undefined;
  nacionalidad?: string | null | undefined;
  nombre: string;
  numero_socio: string;
  observaciones?: string | null | undefined;
  pais?: string | null | undefined;
  poblacion: string;
  profesion?: string | null | undefined;
  provincia?: string | null | undefined;
  telefonos?: Array<TelephoneInput> | null | undefined;
  tipo_membresia: MembershipType;
};

export type CreateUserInput = {
  email: string;
  memberId?: string | null | undefined;
  password: string;
  role: UserRole;
  username: string;
};

/** Parámetros de entrada para el informe de morosos */
export type DelinquentReportInput = {
  /**
   * Fecha de corte para calcular la antigüedad de la deuda.
   * Si no se proporciona, se usa la fecha actual.
   */
  cutoffDate?: string | null | undefined;
  /**
   * Filtrar solo por socios individuales o familias
   * Valores: "INDIVIDUAL" | "FAMILY" | null (ambos)
   */
  debtorType?: string | null | undefined;
  /**
   * Importe mínimo de deuda para incluir en el informe.
   * Útil para filtrar deudas pequeñas.
   * Default: 0
   */
  minAmount?: number | null | undefined;
  /** Paginación */
  pagination?: PaginationInput | null | undefined;
  /**
   * Ordenamiento de resultados
   * Valores: "AMOUNT_DESC" | "AMOUNT_ASC" | "DAYS_DESC" | "DAYS_ASC" | "NAME_ASC"
   * Default: "DAYS_DESC" (más antiguas primero)
   */
  sortBy?: string | null | undefined;
};

export type DocumentType =
  | 'DNI_NIE'
  | 'OTHER'
  | 'SENEGAL_PASSPORT';

export type FamiliarInput = {
  apellidos: string;
  correo_electronico?: string | null | undefined;
  dni_nie?: string | null | undefined;
  document_type?: DocumentType | null | undefined;
  fecha_nacimiento?: string | null | undefined;
  nombre: string;
  parentesco: Parentesco;
  telefonos?: Array<TelephoneInput> | null | undefined;
};

export type FamilyFilter = {
  pagination?: PaginationInput | null | undefined;
  search_term?: string | null | undefined;
  sort?: SortInput | null | undefined;
};

export type GenerateAnnualFeesInput = {
  base_fee_amount: number;
  family_fee_extra: number;
  year: number;
};

export type LoginInput = {
  password: string;
  username: string;
};

export type MemberFilter = {
  estado?: MemberStatus | null | undefined;
  pagination?: PaginationInput | null | undefined;
  search_term?: string | null | undefined;
  sort?: SortInput | null | undefined;
  tipo_membresia?: MembershipType | null | undefined;
};

export type MemberStatus =
  | 'ACTIVE'
  | 'INACTIVE';

export type MembershipType =
  | 'FAMILY'
  | 'INDIVIDUAL';

export type OperationType =
  | 'GASTO_ADMINISTRATIVO'
  | 'GASTO_AYUDA'
  | 'GASTO_BANCARIO'
  | 'GASTO_OTRO'
  | 'GASTO_REPATRIACION'
  | 'INGRESO_CUOTA'
  | 'INGRESO_DONACION'
  | 'INGRESO_OTRO';

export type PaginationInput = {
  page?: number;
  pageSize?: number;
};

export type Parentesco =
  | 'HIJA'
  | 'HIJO'
  | 'OTRO';

export type PaymentFilter = {
  end_date?: string | null | undefined;
  max_amount?: number | null | undefined;
  member_id?: string | null | undefined;
  min_amount?: number | null | undefined;
  pagination?: PaginationInput | null | undefined;
  payment_method?: string | null | undefined;
  sort?: SortInput | null | undefined;
  start_date?: string | null | undefined;
  status?: PaymentStatus | null | undefined;
};

export type PaymentInput = {
  amount: number;
  member_id: string;
  notes?: string | null | undefined;
  payment_method: string;
};

export type PaymentStatus =
  | 'CANCELLED'
  | 'PAID'
  | 'PENDING';

export type RefreshTokenInput = {
  refreshToken: string;
};

export type SortDirection =
  | 'ASC'
  | 'DESC';

export type SortInput = {
  direction: SortDirection;
  field: string;
};

export type TelephoneInput = {
  numero_telefono: string;
};

export type TransactionFilter = {
  category?: string | null | undefined;
  end_date?: string | null | undefined;
  member_id?: string | null | undefined;
  operation_type?: OperationType | null | undefined;
  pagination?: PaginationInput | null | undefined;
  sort?: SortInput | null | undefined;
  start_date?: string | null | undefined;
};

export type TransactionInput = {
  amount: number;
  date: string;
  detail: string;
  member_id?: string | null | undefined;
  operation_type: OperationType;
};

export type UpdateCashFlowInput = {
  amount?: number | null | undefined;
  date?: string | null | undefined;
  detail?: string | null | undefined;
  member_id?: string | null | undefined;
  operation_type?: OperationType | null | undefined;
};

export type UpdateFamilyInput = {
  esposa_apellidos?: string | null | undefined;
  esposa_correo_electronico?: string | null | undefined;
  esposa_document_type?: DocumentType | null | undefined;
  esposa_documento_identidad?: string | null | undefined;
  esposa_nombre?: string | null | undefined;
  esposo_apellidos?: string | null | undefined;
  esposo_correo_electronico?: string | null | undefined;
  esposo_document_type?: DocumentType | null | undefined;
  esposo_documento_identidad?: string | null | undefined;
  esposo_nombre?: string | null | undefined;
  familia_id: string;
  telefonos?: Array<TelephoneInput> | null | undefined;
};

export type UpdateMemberInput = {
  apellidos?: string | null | undefined;
  calle_numero_piso?: string | null | undefined;
  codigo_postal?: string | null | undefined;
  correo_electronico?: string | null | undefined;
  document_type?: DocumentType | null | undefined;
  documento_identidad?: string | null | undefined;
  fecha_nacimiento?: string | null | undefined;
  miembro_id: string;
  nacionalidad?: string | null | undefined;
  nombre?: string | null | undefined;
  observaciones?: string | null | undefined;
  pais?: string | null | undefined;
  poblacion?: string | null | undefined;
  profesion?: string | null | undefined;
  provincia?: string | null | undefined;
  telefonos?: Array<TelephoneInput> | null | undefined;
};

export type UpdateUserInput = {
  email?: string | null | undefined;
  id: string;
  isActive?: boolean | null | undefined;
  memberId?: string | null | undefined;
  password?: string | null | undefined;
  role?: UserRole | null | undefined;
  username?: string | null | undefined;
};

export type UserRole =
  | 'admin'
  | 'user';

export type MemberBasicInfoFragment = { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, tipo_membresia: MembershipType, estado: MemberStatus };

export type MemberFullInfoFragment = { miembro_id: string, numero_socio: string, tipo_membresia: MembershipType, nombre: string, apellidos: string, calle_numero_piso: string, codigo_postal: string, poblacion: string, provincia: string, pais: string, estado: MemberStatus, fecha_alta: string, fecha_baja: string | null, fecha_nacimiento: string | null, documento_identidad: string | null, correo_electronico: string | null, profesion: string | null, nacionalidad: string | null, observaciones: string | null };

export type FamilyBasicInfoFragment = { id: string, numero_socio: string, esposo_nombre: string, esposo_apellidos: string, esposa_nombre: string, esposa_apellidos: string };

export type FamiliarInfoFragment = { id: string, nombre: string, apellidos: string, fecha_nacimiento: string | null, dni_nie: string | null, correo_electronico: string | null };

export type UserInfoFragment = { id: string, username: string, email: string, role: UserRole, isActive: boolean, lastLogin: string | null, emailVerified: boolean, emailVerifiedAt: string | null };

export type PaymentInfoFragment = { id: string, amount: number, payment_date: string | null, status: PaymentStatus, payment_method: string, notes: string | null };

export type CashFlowInfoFragment = { id: string, amount: number, date: string, operation_type: OperationType, detail: string };

export type PageInfoFragmentFragment = { hasNextPage: boolean, hasPreviousPage: boolean, totalCount: number };

export type MutationResultFragment = { success: boolean, message: string | null, error: string | null };

export type GetCurrentUserQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCurrentUserQuery = { getCurrentUser: { id: string, username: string, email: string, role: UserRole, isActive: boolean, lastLogin: string | null, emailVerified: boolean, emailVerifiedAt: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, correo_electronico: string | null } | null } };

export type LoginMutationVariables = Exact<{
  input: LoginInput;
}>;


export type LoginMutation = { login: { accessToken: string, refreshToken: string, expiresAt: string, user: { id: string, username: string, email: string, role: UserRole, isActive: boolean, lastLogin: string | null, emailVerified: boolean, emailVerifiedAt: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, correo_electronico: string | null } | null } } };

export type LogoutMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutMutation = { logout: { success: boolean, message: string | null, error: string | null } };

export type RefreshTokenMutationVariables = Exact<{
  input: RefreshTokenInput;
}>;


export type RefreshTokenMutation = { refreshToken: { accessToken: string, refreshToken: string, expiresAt: string } };

export type ChangePasswordMutationVariables = Exact<{
  input: ChangePasswordInput;
}>;


export type ChangePasswordMutation = { changePassword: { success: boolean, message: string | null, error: string | null } };

export type SendVerificationEmailMutationVariables = Exact<{ [key: string]: never; }>;


export type SendVerificationEmailMutation = { sendVerificationEmail: { success: boolean, message: string | null, error: string | null } };

export type VerifyEmailMutationVariables = Exact<{
  token: string;
}>;


export type VerifyEmailMutation = { verifyEmail: { success: boolean, message: string | null, error: string | null } };

export type ResendVerificationEmailMutationVariables = Exact<{
  email: string;
}>;


export type ResendVerificationEmailMutation = { resendVerificationEmail: { success: boolean, message: string | null, error: string | null } };

export type RequestPasswordResetMutationVariables = Exact<{
  email: string;
}>;


export type RequestPasswordResetMutation = { requestPasswordReset: { success: boolean, message: string | null, error: string | null } };

export type ResetPasswordWithTokenMutationVariables = Exact<{
  token: string;
  newPassword: string;
}>;


export type ResetPasswordWithTokenMutation = { resetPasswordWithToken: { success: boolean, message: string | null, error: string | null } };

export type CashFlowTransactionFieldsFragment = { id: string, date: string, operation_type: OperationType, amount: number, detail: string, running_balance: number, created_at: string, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string } | null, payment: { id: string } | null };

export type GetCashFlowsQueryVariables = Exact<{
  filter?: TransactionFilter | null | undefined;
}>;


export type GetCashFlowsQuery = { getTransactions: { nodes: Array<{ id: string, date: string, operation_type: OperationType, amount: number, detail: string, running_balance: number, created_at: string, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string } | null, payment: { id: string } | null }>, pageInfo: { hasNextPage: boolean, hasPreviousPage: boolean, totalCount: number } } };

export type GetCashFlowBalanceQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCashFlowBalanceQuery = { cashFlowBalance: { totalIncome: number, totalExpenses: number, currentBalance: number } };

export type GetCashFlowQueryVariables = Exact<{
  id: string;
}>;


export type GetCashFlowQuery = { getCashFlow: { id: string, date: string, operation_type: OperationType, amount: number, detail: string, running_balance: number, created_at: string, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string } | null, payment: { id: string } | null } | null };

export type CreateCashFlowMutationVariables = Exact<{
  input: CreateCashFlowInput;
}>;


export type CreateCashFlowMutation = { createCashFlow: { id: string, date: string, operation_type: OperationType, amount: number, detail: string, running_balance: number, created_at: string, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string } | null, payment: { id: string } | null } };

export type UpdateCashFlowMutationVariables = Exact<{
  id: string;
  input: UpdateCashFlowInput;
}>;


export type UpdateCashFlowMutation = { updateCashFlow: { id: string, date: string, operation_type: OperationType, amount: number, detail: string, running_balance: number, created_at: string, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string } | null, payment: { id: string } | null } };

export type DeleteCashFlowMutationVariables = Exact<{
  id: string;
}>;


export type DeleteCashFlowMutation = { deleteCashFlow: { success: boolean, message: string | null } };

export type RegisterTransactionMutationVariables = Exact<{
  input: TransactionInput;
}>;


export type RegisterTransactionMutation = { registerTransaction: { id: string, amount: number, date: string, operation_type: OperationType, detail: string, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, tipo_membresia: MembershipType } | null, payment: { id: string, amount: number, payment_date: string | null, status: PaymentStatus, payment_method: string } | null } };

export type UpdateTransactionMutationVariables = Exact<{
  id: string;
  input: TransactionInput;
}>;


export type UpdateTransactionMutation = { updateTransaction: { id: string, amount: number, date: string, operation_type: OperationType, detail: string, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, tipo_membresia: MembershipType } | null, payment: { id: string, amount: number, payment_date: string | null, status: PaymentStatus, payment_method: string } | null } };

export type AdjustBalanceMutationVariables = Exact<{
  amount: number;
  reason: string;
}>;


export type AdjustBalanceMutation = { adjustBalance: { success: boolean, message: string | null, error: string | null } };

export type GetDashboardStatsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetDashboardStatsQuery = { getDashboardStats: { totalMembers: number, activeMembers: number, inactiveMembers: number, individualMembers: number, familyMembers: number, newMembersThisMonth: number, newMembersLastMonth: number, memberGrowthPercentage: number, totalRevenue: number, monthlyRevenue: number, pendingPayments: number, averagePayment: number, paymentCompletionRate: number, revenueGrowthPercentage: number, currentBalance: number, monthlyExpenses: number, totalTransactions: number, recentPaymentsCount: number, membershipTrend: Array<{ month: string, newMembers: number, totalMembers: number }>, revenueTrend: Array<{ month: string, revenue: number, expenses: number }> } };

export type GetRecentActivityQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;


export type GetRecentActivityQuery = { getRecentActivity: Array<{ id: string, type: ActivityType, description: string, timestamp: string, amount: number | null, relatedMember: { miembro_id: string, nombre: string, apellidos: string } | null, relatedFamily: { id: string, esposo_nombre: string, esposa_nombre: string } | null }> };

export type GetFamilyQueryVariables = Exact<{
  id: string;
}>;


export type GetFamilyQuery = { getFamily: { id: string, numero_socio: string, esposo_nombre: string, esposo_apellidos: string, esposa_nombre: string, esposa_apellidos: string, miembro_origen: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string } | null, telefonos: Array<{ numero_telefono: string }> | null, familiares: Array<{ id: string, nombre: string, apellidos: string, fecha_nacimiento: string | null, dni_nie: string | null, document_type: DocumentType | null, correo_electronico: string | null, parentesco: Parentesco, telefonos: Array<{ numero_telefono: string }> | null }> | null } | null };

export type GetFamilyByOriginMemberQueryVariables = Exact<{
  memberId: string;
}>;


export type GetFamilyByOriginMemberQuery = { getFamilyByOriginMember: { id: string, numero_socio: string, esposo_nombre: string, esposo_apellidos: string, esposa_nombre: string, esposa_apellidos: string, esposa_fecha_nacimiento: string | null, esposa_document_type: DocumentType | null, esposa_documento_identidad: string | null, esposa_correo_electronico: string | null, miembro_origen: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string } | null, telefonos: Array<{ numero_telefono: string }> | null, familiares: Array<{ id: string, nombre: string, apellidos: string, fecha_nacimiento: string | null, dni_nie: string | null, document_type: DocumentType | null, correo_electronico: string | null, parentesco: Parentesco, telefonos: Array<{ numero_telefono: string }> | null }> | null } | null };

export type ListFamiliesQueryVariables = Exact<{
  filter?: FamilyFilter | null | undefined;
}>;


export type ListFamiliesQuery = { listFamilies: { nodes: Array<{ id: string, numero_socio: string, esposo_nombre: string, esposo_apellidos: string, esposa_nombre: string, esposa_apellidos: string, miembro_origen: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string } | null, telefonos: Array<{ numero_telefono: string }> | null, familiares: Array<{ id: string, nombre: string, apellidos: string, fecha_nacimiento: string | null, dni_nie: string | null, document_type: DocumentType | null, correo_electronico: string | null, parentesco: Parentesco, telefonos: Array<{ numero_telefono: string }> | null }> | null }>, pageInfo: { hasNextPage: boolean, hasPreviousPage: boolean, totalCount: number } } };

export type GetFamilyMembersQueryVariables = Exact<{
  familyId: string;
}>;


export type GetFamilyMembersQuery = { getFamilyMembers: Array<{ id: string, nombre: string, apellidos: string, fecha_nacimiento: string | null, dni_nie: string | null, document_type: DocumentType | null, correo_electronico: string | null, parentesco: Parentesco, telefonos: Array<{ numero_telefono: string }> | null }> };

export type CreateFamilyMutationVariables = Exact<{
  input: CreateFamilyInput;
}>;


export type CreateFamilyMutation = { createFamily: { id: string, numero_socio: string, esposo_nombre: string, esposo_apellidos: string, esposa_nombre: string, esposa_apellidos: string, miembro_origen: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string } | null, telefonos: Array<{ numero_telefono: string }> | null, familiares: Array<{ id: string, nombre: string, apellidos: string, fecha_nacimiento: string | null, dni_nie: string | null, document_type: DocumentType | null, correo_electronico: string | null, parentesco: Parentesco, telefonos: Array<{ numero_telefono: string }> | null }> | null } };

export type UpdateFamilyMutationVariables = Exact<{
  input: UpdateFamilyInput;
}>;


export type UpdateFamilyMutation = { updateFamily: { id: string, numero_socio: string, esposo_nombre: string, esposo_apellidos: string, esposa_nombre: string, esposa_apellidos: string, miembro_origen: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string } | null, telefonos: Array<{ numero_telefono: string }> | null, familiares: Array<{ id: string, nombre: string, apellidos: string, fecha_nacimiento: string | null, dni_nie: string | null, document_type: DocumentType | null, correo_electronico: string | null, parentesco: Parentesco, telefonos: Array<{ numero_telefono: string }> | null }> | null } };

export type AddFamilyMemberMutationVariables = Exact<{
  family_id: string;
  familiar: FamiliarInput;
}>;


export type AddFamilyMemberMutation = { addFamilyMember: { id: string, numero_socio: string, esposo_nombre: string, esposo_apellidos: string, esposa_nombre: string, esposa_apellidos: string, miembro_origen: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string } | null, telefonos: Array<{ numero_telefono: string }> | null, familiares: Array<{ id: string, nombre: string, apellidos: string, fecha_nacimiento: string | null, dni_nie: string | null, document_type: DocumentType | null, correo_electronico: string | null, parentesco: Parentesco, telefonos: Array<{ numero_telefono: string }> | null }> | null } };

export type UpdateFamilyMemberMutationVariables = Exact<{
  familiarId: string;
  familiar: FamiliarInput;
}>;


export type UpdateFamilyMemberMutation = { updateFamilyMember: { id: string, familiares: Array<{ id: string, nombre: string, apellidos: string, fecha_nacimiento: string | null, dni_nie: string | null, document_type: DocumentType | null, correo_electronico: string | null, parentesco: Parentesco, telefonos: Array<{ numero_telefono: string }> | null }> | null } };

export type RemoveFamilyMemberMutationVariables = Exact<{
  familiar_id: string;
}>;


export type RemoveFamilyMemberMutation = { removeFamilyMember: { success: boolean, message: string | null, error: string | null } };

export type ListAnnualFeesQueryVariables = Exact<{ [key: string]: never; }>;


export type ListAnnualFeesQuery = { listAnnualFees: Array<{ id: string, year: number, base_fee_amount: number, family_fee_extra: number, due_date: string }> };

export type AnnualFeeGenerationOptionsQueryVariables = Exact<{ [key: string]: never; }>;


export type AnnualFeeGenerationOptionsQuery = { annualFeeGenerationOptions: { year: number, fee_exists: boolean, amounts_locked: boolean, pending_payments: number, base_fee_amount: number, family_fee_extra: number } };

export type GenerateAnnualFeesMutationVariables = Exact<{
  input: GenerateAnnualFeesInput;
}>;


export type GenerateAnnualFeesMutation = { generateAnnualFees: { year: number, membership_fee_id: string, payments_generated: number, payments_existing: number, total_members: number, total_expected_amount: number, details: Array<{ member_id: string, member_number: string, member_name: string, amount: number, was_created: boolean, error: string | null }> } };

export type HealthQueryVariables = Exact<{ [key: string]: never; }>;


export type HealthQuery = { health: string };

export type PingQueryVariables = Exact<{ [key: string]: never; }>;


export type PingQuery = { ping: string };

export type ValidateDocumentQueryVariables = Exact<{
  documentNumber: string;
}>;


export type ValidateDocumentQuery = { checkDocumentValidity: { isValid: boolean, normalizedValue: string | null, errorMessage: string | null } };

export type CheckMemberNumberExistsQueryVariables = Exact<{
  memberNumber: string;
}>;


export type CheckMemberNumberExistsQuery = { checkMemberNumberExists: boolean };

export type GetNextMemberNumberQueryVariables = Exact<{
  isFamily: boolean;
}>;


export type GetNextMemberNumberQuery = { getNextMemberNumber: string };

export type GetMemberQueryVariables = Exact<{
  id: string;
}>;


export type GetMemberQuery = { getMember: { miembro_id: string, numero_socio: string, tipo_membresia: MembershipType, nombre: string, apellidos: string, calle_numero_piso: string, codigo_postal: string, poblacion: string, provincia: string, pais: string, estado: MemberStatus, fecha_alta: string, fecha_baja: string | null, fecha_nacimiento: string | null, document_type: DocumentType | null, documento_identidad: string | null, correo_electronico: string | null, profesion: string | null, nacionalidad: string | null, observaciones: string | null, telefonos: Array<{ numero_telefono: string }> | null } | null };

export type ListMembersQueryVariables = Exact<{
  filter?: MemberFilter | null | undefined;
}>;


export type ListMembersQuery = { listMembers: { nodes: Array<{ miembro_id: string, numero_socio: string, tipo_membresia: MembershipType, nombre: string, apellidos: string, calle_numero_piso: string, codigo_postal: string, poblacion: string, provincia: string, pais: string, estado: MemberStatus, fecha_alta: string, fecha_baja: string | null, fecha_nacimiento: string | null, documento_identidad: string | null, correo_electronico: string | null, profesion: string | null, nacionalidad: string | null, observaciones: string | null, telefonos: Array<{ numero_telefono: string }> | null }>, pageInfo: { hasNextPage: boolean, hasPreviousPage: boolean, totalCount: number } } };

export type SearchMembersQueryVariables = Exact<{
  criteria: string;
}>;


export type SearchMembersQuery = { searchMembers: Array<{ miembro_id: string, numero_socio: string, tipo_membresia: MembershipType, nombre: string, apellidos: string, calle_numero_piso: string, codigo_postal: string, poblacion: string, provincia: string, pais: string, estado: MemberStatus, fecha_alta: string, fecha_baja: string | null, fecha_nacimiento: string | null, documento_identidad: string | null, correo_electronico: string | null, profesion: string | null, nacionalidad: string | null, observaciones: string | null, telefonos: Array<{ numero_telefono: string }> | null }> };

export type SearchMembersWithoutUserQueryVariables = Exact<{
  criteria: string;
}>;


export type SearchMembersWithoutUserQuery = { searchMembersWithoutUser: Array<{ miembro_id: string, numero_socio: string, tipo_membresia: MembershipType, nombre: string, apellidos: string, estado: MemberStatus, documento_identidad: string | null, correo_electronico: string | null }> };

export type CreateMemberMutationVariables = Exact<{
  input: CreateMemberInput;
}>;


export type CreateMemberMutation = { createMember: { miembro_id: string, numero_socio: string, tipo_membresia: MembershipType, nombre: string, apellidos: string, calle_numero_piso: string, codigo_postal: string, poblacion: string, provincia: string, pais: string, estado: MemberStatus, fecha_alta: string, fecha_baja: string | null, fecha_nacimiento: string | null, document_type: DocumentType | null, documento_identidad: string | null, correo_electronico: string | null, profesion: string | null, nacionalidad: string | null, observaciones: string | null, telefonos: Array<{ numero_telefono: string }> | null } };

export type UpdateMemberMutationVariables = Exact<{
  input: UpdateMemberInput;
}>;


export type UpdateMemberMutation = { updateMember: { miembro_id: string, numero_socio: string, tipo_membresia: MembershipType, nombre: string, apellidos: string, calle_numero_piso: string, codigo_postal: string, poblacion: string, provincia: string, pais: string, estado: MemberStatus, fecha_alta: string, fecha_baja: string | null, fecha_nacimiento: string | null, document_type: DocumentType | null, documento_identidad: string | null, correo_electronico: string | null, profesion: string | null, nacionalidad: string | null, observaciones: string | null, telefonos: Array<{ numero_telefono: string }> | null } };

export type DeleteMemberMutationVariables = Exact<{
  id: string;
}>;


export type DeleteMemberMutation = { deleteMember: { success: boolean, message: string | null, error: string | null } };

export type ChangeMemberStatusMutationVariables = Exact<{
  id: string;
  status: MemberStatus;
}>;


export type ChangeMemberStatusMutation = { changeMemberStatus: { miembro_id: string, numero_socio: string, tipo_membresia: MembershipType, nombre: string, apellidos: string, calle_numero_piso: string, codigo_postal: string, poblacion: string, provincia: string, pais: string, estado: MemberStatus, fecha_alta: string, fecha_baja: string | null, fecha_nacimiento: string | null, documento_identidad: string | null, correo_electronico: string | null, profesion: string | null, nacionalidad: string | null, observaciones: string | null, telefonos: Array<{ numero_telefono: string }> | null } };

export type GetPaymentQueryVariables = Exact<{
  id: string;
}>;


export type GetPaymentQuery = { getPayment: { id: string, amount: number, payment_date: string | null, status: PaymentStatus, payment_method: string, notes: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, tipo_membresia: MembershipType }, membership_fee: { id: string, year: number } | null } | null };

export type GetMemberPaymentsQueryVariables = Exact<{
  memberId: string;
}>;


export type GetMemberPaymentsQuery = { getMemberPayments: Array<{ id: string, amount: number, payment_date: string | null, status: PaymentStatus, payment_method: string, notes: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, tipo_membresia: MembershipType }, membership_fee: { id: string, year: number } | null }> };

export type GetFamilyPaymentsQueryVariables = Exact<{
  familyId: string;
}>;


export type GetFamilyPaymentsQuery = { getFamilyPayments: Array<{ id: string, amount: number, payment_date: string | null, status: PaymentStatus, payment_method: string, notes: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, tipo_membresia: MembershipType }, membership_fee: { id: string, year: number } | null }> };

export type GetPaymentStatusQueryVariables = Exact<{
  id: string;
}>;


export type GetPaymentStatusQuery = { getPaymentStatus: PaymentStatus };

export type ListPaymentsQueryVariables = Exact<{
  filter?: PaymentFilter | null | undefined;
}>;


export type ListPaymentsQuery = { listPayments: { nodes: Array<{ id: string, amount: number, payment_date: string | null, status: PaymentStatus, payment_method: string, notes: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, tipo_membresia: MembershipType }, membership_fee: { id: string, year: number } | null }>, pageInfo: { hasNextPage: boolean, hasPreviousPage: boolean, totalCount: number } } };

export type RegisterPaymentMutationVariables = Exact<{
  input: PaymentInput;
}>;


export type RegisterPaymentMutation = { registerPayment: { id: string, amount: number, payment_date: string | null, status: PaymentStatus, payment_method: string, notes: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, tipo_membresia: MembershipType } } };

export type UpdatePaymentMutationVariables = Exact<{
  id: string;
  input: PaymentInput;
}>;


export type UpdatePaymentMutation = { updatePayment: { id: string, amount: number, payment_date: string | null, status: PaymentStatus, payment_method: string, notes: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, tipo_membresia: MembershipType } } };

export type ConfirmPaymentMutationVariables = Exact<{
  id: string;
  paymentMethod: string;
  paymentDate?: string | null | undefined;
  notes?: string | null | undefined;
  amount?: number | null | undefined;
}>;


export type ConfirmPaymentMutation = { confirmPayment: { id: string, amount: number, payment_date: string | null, status: PaymentStatus, payment_method: string, notes: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, tipo_membresia: MembershipType } } };

export type CancelPaymentMutationVariables = Exact<{
  id: string;
  reason: string;
}>;


export type CancelPaymentMutation = { cancelPayment: { success: boolean, message: string | null, error: string | null } };

export type GetDelinquentReportQueryVariables = Exact<{
  input?: DelinquentReportInput | null | undefined;
}>;


export type GetDelinquentReportQuery = { getDelinquentReport: { generatedAt: string, debtors: Array<{ memberId: string | null, familyId: string | null, type: string, totalDebt: number, oldestDebtDays: number, oldestDebtDate: string, lastPaymentDate: string | null, lastPaymentAmount: number | null, member: { id: string, memberNumber: string, firstName: string, lastName: string, email: string | null, phone: string | null, status: string } | null, family: { id: string, familyName: string, totalMembers: number, primaryMember: { id: string, memberNumber: string, firstName: string, lastName: string, email: string | null, phone: string | null } } | null, pendingPayments: Array<{ id: string, amount: number, createdAt: string, daysOverdue: number, notes: string | null }> }>, pageInfo: { totalCount: number, hasNextPage: boolean, hasPreviousPage: boolean }, summary: { totalDebtors: number, individualDebtors: number, familyDebtors: number, totalDebtAmount: number, averageDaysOverdue: number, averageDebtPerDebtor: number } } };

export type HealthCheckQueryVariables = Exact<{ [key: string]: never; }>;


export type HealthCheckQuery = { health: string };

export type GetUserQueryVariables = Exact<{
  id: string;
}>;


export type GetUserQuery = { getUser: { id: string, username: string, email: string, role: UserRole, isActive: boolean, lastLogin: string | null, emailVerified: boolean, emailVerifiedAt: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, correo_electronico: string | null } | null } | null };

export type ListUsersQueryVariables = Exact<{
  page?: number | null | undefined;
  pageSize?: number | null | undefined;
}>;


export type ListUsersQuery = { listUsers: { nodes: Array<{ id: string, username: string, email: string, role: UserRole, isActive: boolean, lastLogin: string | null, emailVerified: boolean, emailVerifiedAt: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, correo_electronico: string | null } | null }>, pageInfo: { hasNextPage: boolean, hasPreviousPage: boolean, totalCount: number } } };

export type CreateUserMutationVariables = Exact<{
  input: CreateUserInput;
}>;


export type CreateUserMutation = { createUser: { id: string, username: string, email: string, role: UserRole, isActive: boolean, lastLogin: string | null, emailVerified: boolean, emailVerifiedAt: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, correo_electronico: string | null } | null } };

export type UpdateUserMutationVariables = Exact<{
  input: UpdateUserInput;
}>;


export type UpdateUserMutation = { updateUser: { id: string, username: string, email: string, role: UserRole, isActive: boolean, lastLogin: string | null, emailVerified: boolean, emailVerifiedAt: string | null, member: { miembro_id: string, numero_socio: string, nombre: string, apellidos: string, correo_electronico: string | null } | null } };

export type DeleteUserMutationVariables = Exact<{
  id: string;
}>;


export type DeleteUserMutation = { deleteUser: { success: boolean, message: string | null, error: string | null } };

export type ResetUserPasswordMutationVariables = Exact<{
  userId: string;
  newPassword: string;
}>;


export type ResetUserPasswordMutation = { resetUserPassword: { success: boolean, message: string | null, error: string | null } };

export const MemberBasicInfoFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MemberBasicInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Member"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}},{"kind":"Field","name":{"kind":"Name","value":"estado"}}]}}]} as unknown as DocumentNode<MemberBasicInfoFragment, unknown>;
export const MemberFullInfoFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MemberFullInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Member"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"calle_numero_piso"}},{"kind":"Field","name":{"kind":"Name","value":"codigo_postal"}},{"kind":"Field","name":{"kind":"Name","value":"poblacion"}},{"kind":"Field","name":{"kind":"Name","value":"provincia"}},{"kind":"Field","name":{"kind":"Name","value":"pais"}},{"kind":"Field","name":{"kind":"Name","value":"estado"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_alta"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_baja"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"documento_identidad"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"profesion"}},{"kind":"Field","name":{"kind":"Name","value":"nacionalidad"}},{"kind":"Field","name":{"kind":"Name","value":"observaciones"}}]}}]} as unknown as DocumentNode<MemberFullInfoFragment, unknown>;
export const FamilyBasicInfoFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FamilyBasicInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Family"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"esposo_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposo_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_apellidos"}}]}}]} as unknown as DocumentNode<FamilyBasicInfoFragment, unknown>;
export const FamiliarInfoFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FamiliarInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Familiar"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"dni_nie"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}}]}}]} as unknown as DocumentNode<FamiliarInfoFragment, unknown>;
export const UserInfoFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"UserInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"User"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isActive"}},{"kind":"Field","name":{"kind":"Name","value":"lastLogin"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerified"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerifiedAt"}}]}}]} as unknown as DocumentNode<UserInfoFragment, unknown>;
export const PaymentInfoFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PaymentInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Payment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"payment_date"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"payment_method"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}}]}}]} as unknown as DocumentNode<PaymentInfoFragment, unknown>;
export const CashFlowInfoFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CashFlowInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"CashFlow"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"operation_type"}},{"kind":"Field","name":{"kind":"Name","value":"detail"}}]}}]} as unknown as DocumentNode<CashFlowInfoFragment, unknown>;
export const PageInfoFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PageInfoFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PageInfo"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"hasPreviousPage"}},{"kind":"Field","name":{"kind":"Name","value":"totalCount"}}]}}]} as unknown as DocumentNode<PageInfoFragmentFragment, unknown>;
export const MutationResultFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MutationResult"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"MutationResponse"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]} as unknown as DocumentNode<MutationResultFragment, unknown>;
export const CashFlowTransactionFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CashFlowTransactionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"CashFlow"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"operation_type"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"detail"}},{"kind":"Field","name":{"kind":"Name","value":"running_balance"}},{"kind":"Field","name":{"kind":"Name","value":"created_at"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}}]}},{"kind":"Field","name":{"kind":"Name","value":"payment"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<CashFlowTransactionFieldsFragment, unknown>;
export const GetCurrentUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCurrentUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getCurrentUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}}]}},{"kind":"Field","name":{"kind":"Name","value":"isActive"}},{"kind":"Field","name":{"kind":"Name","value":"lastLogin"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerified"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerifiedAt"}}]}}]}}]} as unknown as DocumentNode<GetCurrentUserQuery, GetCurrentUserQueryVariables>;
export const LoginDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Login"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"LoginInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}}]}},{"kind":"Field","name":{"kind":"Name","value":"isActive"}},{"kind":"Field","name":{"kind":"Name","value":"lastLogin"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerified"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerifiedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessToken"}},{"kind":"Field","name":{"kind":"Name","value":"refreshToken"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}}]}}]}}]} as unknown as DocumentNode<LoginMutation, LoginMutationVariables>;
export const LogoutDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Logout"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"logout"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<LogoutMutation, LogoutMutationVariables>;
export const RefreshTokenDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RefreshToken"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"RefreshTokenInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"refreshToken"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"accessToken"}},{"kind":"Field","name":{"kind":"Name","value":"refreshToken"}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}}]}}]}}]} as unknown as DocumentNode<RefreshTokenMutation, RefreshTokenMutationVariables>;
export const ChangePasswordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ChangePassword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ChangePasswordInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"changePassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<ChangePasswordMutation, ChangePasswordMutationVariables>;
export const SendVerificationEmailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SendVerificationEmail"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sendVerificationEmail"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<SendVerificationEmailMutation, SendVerificationEmailMutationVariables>;
export const VerifyEmailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"VerifyEmail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"token"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"verifyEmail"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"token"},"value":{"kind":"Variable","name":{"kind":"Name","value":"token"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<VerifyEmailMutation, VerifyEmailMutationVariables>;
export const ResendVerificationEmailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ResendVerificationEmail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"resendVerificationEmail"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<ResendVerificationEmailMutation, ResendVerificationEmailMutationVariables>;
export const RequestPasswordResetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RequestPasswordReset"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"requestPasswordReset"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<RequestPasswordResetMutation, RequestPasswordResetMutationVariables>;
export const ResetPasswordWithTokenDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ResetPasswordWithToken"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"token"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newPassword"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"resetPasswordWithToken"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"token"},"value":{"kind":"Variable","name":{"kind":"Name","value":"token"}}},{"kind":"Argument","name":{"kind":"Name","value":"newPassword"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newPassword"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<ResetPasswordWithTokenMutation, ResetPasswordWithTokenMutationVariables>;
export const GetCashFlowsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCashFlows"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TransactionFilter"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getTransactions"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CashFlowTransactionFields"}}]}},{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"hasPreviousPage"}},{"kind":"Field","name":{"kind":"Name","value":"totalCount"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CashFlowTransactionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"CashFlow"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"operation_type"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"detail"}},{"kind":"Field","name":{"kind":"Name","value":"running_balance"}},{"kind":"Field","name":{"kind":"Name","value":"created_at"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}}]}},{"kind":"Field","name":{"kind":"Name","value":"payment"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GetCashFlowsQuery, GetCashFlowsQueryVariables>;
export const GetCashFlowBalanceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCashFlowBalance"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cashFlowBalance"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalIncome"}},{"kind":"Field","name":{"kind":"Name","value":"totalExpenses"}},{"kind":"Field","name":{"kind":"Name","value":"currentBalance"}}]}}]}}]} as unknown as DocumentNode<GetCashFlowBalanceQuery, GetCashFlowBalanceQueryVariables>;
export const GetCashFlowDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCashFlow"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getCashFlow"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CashFlowTransactionFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CashFlowTransactionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"CashFlow"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"operation_type"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"detail"}},{"kind":"Field","name":{"kind":"Name","value":"running_balance"}},{"kind":"Field","name":{"kind":"Name","value":"created_at"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}}]}},{"kind":"Field","name":{"kind":"Name","value":"payment"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<GetCashFlowQuery, GetCashFlowQueryVariables>;
export const CreateCashFlowDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateCashFlow"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateCashFlowInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createCashFlow"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CashFlowTransactionFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CashFlowTransactionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"CashFlow"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"operation_type"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"detail"}},{"kind":"Field","name":{"kind":"Name","value":"running_balance"}},{"kind":"Field","name":{"kind":"Name","value":"created_at"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}}]}},{"kind":"Field","name":{"kind":"Name","value":"payment"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<CreateCashFlowMutation, CreateCashFlowMutationVariables>;
export const UpdateCashFlowDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateCashFlow"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateCashFlowInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateCashFlow"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CashFlowTransactionFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CashFlowTransactionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"CashFlow"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"operation_type"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"detail"}},{"kind":"Field","name":{"kind":"Name","value":"running_balance"}},{"kind":"Field","name":{"kind":"Name","value":"created_at"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}}]}},{"kind":"Field","name":{"kind":"Name","value":"payment"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<UpdateCashFlowMutation, UpdateCashFlowMutationVariables>;
export const DeleteCashFlowDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteCashFlow"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteCashFlow"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]} as unknown as DocumentNode<DeleteCashFlowMutation, DeleteCashFlowMutationVariables>;
export const RegisterTransactionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RegisterTransaction"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"TransactionInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"registerTransaction"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"operation_type"}},{"kind":"Field","name":{"kind":"Name","value":"detail"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}}]}},{"kind":"Field","name":{"kind":"Name","value":"payment"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"payment_date"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"payment_method"}}]}}]}}]}}]} as unknown as DocumentNode<RegisterTransactionMutation, RegisterTransactionMutationVariables>;
export const UpdateTransactionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateTransaction"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"TransactionInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateTransaction"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"operation_type"}},{"kind":"Field","name":{"kind":"Name","value":"detail"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}}]}},{"kind":"Field","name":{"kind":"Name","value":"payment"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"payment_date"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"payment_method"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateTransactionMutation, UpdateTransactionMutationVariables>;
export const AdjustBalanceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AdjustBalance"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"amount"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Float"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"reason"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adjustBalance"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"amount"},"value":{"kind":"Variable","name":{"kind":"Name","value":"amount"}}},{"kind":"Argument","name":{"kind":"Name","value":"reason"},"value":{"kind":"Variable","name":{"kind":"Name","value":"reason"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<AdjustBalanceMutation, AdjustBalanceMutationVariables>;
export const GetDashboardStatsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetDashboardStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getDashboardStats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalMembers"}},{"kind":"Field","name":{"kind":"Name","value":"activeMembers"}},{"kind":"Field","name":{"kind":"Name","value":"inactiveMembers"}},{"kind":"Field","name":{"kind":"Name","value":"individualMembers"}},{"kind":"Field","name":{"kind":"Name","value":"familyMembers"}},{"kind":"Field","name":{"kind":"Name","value":"newMembersThisMonth"}},{"kind":"Field","name":{"kind":"Name","value":"newMembersLastMonth"}},{"kind":"Field","name":{"kind":"Name","value":"memberGrowthPercentage"}},{"kind":"Field","name":{"kind":"Name","value":"totalRevenue"}},{"kind":"Field","name":{"kind":"Name","value":"monthlyRevenue"}},{"kind":"Field","name":{"kind":"Name","value":"pendingPayments"}},{"kind":"Field","name":{"kind":"Name","value":"averagePayment"}},{"kind":"Field","name":{"kind":"Name","value":"paymentCompletionRate"}},{"kind":"Field","name":{"kind":"Name","value":"revenueGrowthPercentage"}},{"kind":"Field","name":{"kind":"Name","value":"currentBalance"}},{"kind":"Field","name":{"kind":"Name","value":"monthlyExpenses"}},{"kind":"Field","name":{"kind":"Name","value":"totalTransactions"}},{"kind":"Field","name":{"kind":"Name","value":"recentPaymentsCount"}},{"kind":"Field","name":{"kind":"Name","value":"membershipTrend"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"month"}},{"kind":"Field","name":{"kind":"Name","value":"newMembers"}},{"kind":"Field","name":{"kind":"Name","value":"totalMembers"}}]}},{"kind":"Field","name":{"kind":"Name","value":"revenueTrend"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"month"}},{"kind":"Field","name":{"kind":"Name","value":"revenue"}},{"kind":"Field","name":{"kind":"Name","value":"expenses"}}]}}]}}]}}]} as unknown as DocumentNode<GetDashboardStatsQuery, GetDashboardStatsQueryVariables>;
export const GetRecentActivityDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetRecentActivity"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getRecentActivity"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"timestamp"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"relatedMember"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}}]}},{"kind":"Field","name":{"kind":"Name","value":"relatedFamily"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"esposo_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_nombre"}}]}}]}}]}}]} as unknown as DocumentNode<GetRecentActivityQuery, GetRecentActivityQueryVariables>;
export const GetFamilyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetFamily"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getFamily"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"miembro_origen"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}}]}},{"kind":"Field","name":{"kind":"Name","value":"esposo_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposo_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}},{"kind":"Field","name":{"kind":"Name","value":"familiares"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"dni_nie"}},{"kind":"Field","name":{"kind":"Name","value":"document_type"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"parentesco"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetFamilyQuery, GetFamilyQueryVariables>;
export const GetFamilyByOriginMemberDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetFamilyByOriginMember"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"memberId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getFamilyByOriginMember"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"memberId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"memberId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"miembro_origen"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}}]}},{"kind":"Field","name":{"kind":"Name","value":"esposo_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposo_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_document_type"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_documento_identidad"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}},{"kind":"Field","name":{"kind":"Name","value":"familiares"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"dni_nie"}},{"kind":"Field","name":{"kind":"Name","value":"document_type"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"parentesco"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetFamilyByOriginMemberQuery, GetFamilyByOriginMemberQueryVariables>;
export const ListFamiliesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListFamilies"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"FamilyFilter"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listFamilies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"miembro_origen"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}}]}},{"kind":"Field","name":{"kind":"Name","value":"esposo_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposo_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}},{"kind":"Field","name":{"kind":"Name","value":"familiares"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"dni_nie"}},{"kind":"Field","name":{"kind":"Name","value":"document_type"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"parentesco"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"hasPreviousPage"}},{"kind":"Field","name":{"kind":"Name","value":"totalCount"}}]}}]}}]}}]} as unknown as DocumentNode<ListFamiliesQuery, ListFamiliesQueryVariables>;
export const GetFamilyMembersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetFamilyMembers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"familyId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getFamilyMembers"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"familyId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"familyId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"dni_nie"}},{"kind":"Field","name":{"kind":"Name","value":"document_type"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"parentesco"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}}]} as unknown as DocumentNode<GetFamilyMembersQuery, GetFamilyMembersQueryVariables>;
export const CreateFamilyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateFamily"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateFamilyInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createFamily"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"miembro_origen"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}}]}},{"kind":"Field","name":{"kind":"Name","value":"esposo_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposo_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}},{"kind":"Field","name":{"kind":"Name","value":"familiares"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"dni_nie"}},{"kind":"Field","name":{"kind":"Name","value":"document_type"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"parentesco"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}}]}}]} as unknown as DocumentNode<CreateFamilyMutation, CreateFamilyMutationVariables>;
export const UpdateFamilyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateFamily"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateFamilyInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateFamily"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"miembro_origen"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}}]}},{"kind":"Field","name":{"kind":"Name","value":"esposo_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposo_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}},{"kind":"Field","name":{"kind":"Name","value":"familiares"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"dni_nie"}},{"kind":"Field","name":{"kind":"Name","value":"document_type"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"parentesco"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}}]}}]} as unknown as DocumentNode<UpdateFamilyMutation, UpdateFamilyMutationVariables>;
export const AddFamilyMemberDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AddFamilyMember"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"family_id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"familiar"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"FamiliarInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"addFamilyMember"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"family_id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"family_id"}}},{"kind":"Argument","name":{"kind":"Name","value":"familiar"},"value":{"kind":"Variable","name":{"kind":"Name","value":"familiar"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"miembro_origen"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}}]}},{"kind":"Field","name":{"kind":"Name","value":"esposo_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposo_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_nombre"}},{"kind":"Field","name":{"kind":"Name","value":"esposa_apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}},{"kind":"Field","name":{"kind":"Name","value":"familiares"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"dni_nie"}},{"kind":"Field","name":{"kind":"Name","value":"document_type"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"parentesco"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}}]}}]} as unknown as DocumentNode<AddFamilyMemberMutation, AddFamilyMemberMutationVariables>;
export const UpdateFamilyMemberDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateFamilyMember"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"familiarId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"familiar"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"FamiliarInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateFamilyMember"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"familiar_id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"familiarId"}}},{"kind":"Argument","name":{"kind":"Name","value":"familiar"},"value":{"kind":"Variable","name":{"kind":"Name","value":"familiar"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"familiares"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"dni_nie"}},{"kind":"Field","name":{"kind":"Name","value":"document_type"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"parentesco"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}}]}}]} as unknown as DocumentNode<UpdateFamilyMemberMutation, UpdateFamilyMemberMutationVariables>;
export const RemoveFamilyMemberDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RemoveFamilyMember"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"familiar_id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"removeFamilyMember"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"familiar_id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"familiar_id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<RemoveFamilyMemberMutation, RemoveFamilyMemberMutationVariables>;
export const ListAnnualFeesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListAnnualFees"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listAnnualFees"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"base_fee_amount"}},{"kind":"Field","name":{"kind":"Name","value":"family_fee_extra"}},{"kind":"Field","name":{"kind":"Name","value":"due_date"}}]}}]}}]} as unknown as DocumentNode<ListAnnualFeesQuery, ListAnnualFeesQueryVariables>;
export const AnnualFeeGenerationOptionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AnnualFeeGenerationOptions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"annualFeeGenerationOptions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"fee_exists"}},{"kind":"Field","name":{"kind":"Name","value":"amounts_locked"}},{"kind":"Field","name":{"kind":"Name","value":"pending_payments"}},{"kind":"Field","name":{"kind":"Name","value":"base_fee_amount"}},{"kind":"Field","name":{"kind":"Name","value":"family_fee_extra"}}]}}]}}]} as unknown as DocumentNode<AnnualFeeGenerationOptionsQuery, AnnualFeeGenerationOptionsQueryVariables>;
export const GenerateAnnualFeesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"GenerateAnnualFees"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"GenerateAnnualFeesInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"generateAnnualFees"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"membership_fee_id"}},{"kind":"Field","name":{"kind":"Name","value":"payments_generated"}},{"kind":"Field","name":{"kind":"Name","value":"payments_existing"}},{"kind":"Field","name":{"kind":"Name","value":"total_members"}},{"kind":"Field","name":{"kind":"Name","value":"total_expected_amount"}},{"kind":"Field","name":{"kind":"Name","value":"details"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"member_id"}},{"kind":"Field","name":{"kind":"Name","value":"member_number"}},{"kind":"Field","name":{"kind":"Name","value":"member_name"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"was_created"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]}}]} as unknown as DocumentNode<GenerateAnnualFeesMutation, GenerateAnnualFeesMutationVariables>;
export const HealthDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Health"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"health"}}]}}]} as unknown as DocumentNode<HealthQuery, HealthQueryVariables>;
export const PingDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Ping"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ping"}}]}}]} as unknown as DocumentNode<PingQuery, PingQueryVariables>;
export const ValidateDocumentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ValidateDocument"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"documentNumber"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"checkDocumentValidity"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"documentNumber"},"value":{"kind":"Variable","name":{"kind":"Name","value":"documentNumber"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"isValid"}},{"kind":"Field","name":{"kind":"Name","value":"normalizedValue"}},{"kind":"Field","name":{"kind":"Name","value":"errorMessage"}}]}}]}}]} as unknown as DocumentNode<ValidateDocumentQuery, ValidateDocumentQueryVariables>;
export const CheckMemberNumberExistsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CheckMemberNumberExists"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"memberNumber"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"checkMemberNumberExists"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"memberNumber"},"value":{"kind":"Variable","name":{"kind":"Name","value":"memberNumber"}}}]}]}}]} as unknown as DocumentNode<CheckMemberNumberExistsQuery, CheckMemberNumberExistsQueryVariables>;
export const GetNextMemberNumberDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetNextMemberNumber"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"isFamily"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getNextMemberNumber"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"isFamily"},"value":{"kind":"Variable","name":{"kind":"Name","value":"isFamily"}}}]}]}}]} as unknown as DocumentNode<GetNextMemberNumberQuery, GetNextMemberNumberQueryVariables>;
export const GetMemberDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetMember"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMember"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"calle_numero_piso"}},{"kind":"Field","name":{"kind":"Name","value":"codigo_postal"}},{"kind":"Field","name":{"kind":"Name","value":"poblacion"}},{"kind":"Field","name":{"kind":"Name","value":"provincia"}},{"kind":"Field","name":{"kind":"Name","value":"pais"}},{"kind":"Field","name":{"kind":"Name","value":"estado"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_alta"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_baja"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"document_type"}},{"kind":"Field","name":{"kind":"Name","value":"documento_identidad"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"profesion"}},{"kind":"Field","name":{"kind":"Name","value":"nacionalidad"}},{"kind":"Field","name":{"kind":"Name","value":"observaciones"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}}]} as unknown as DocumentNode<GetMemberQuery, GetMemberQueryVariables>;
export const ListMembersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListMembers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MemberFilter"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listMembers"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"calle_numero_piso"}},{"kind":"Field","name":{"kind":"Name","value":"codigo_postal"}},{"kind":"Field","name":{"kind":"Name","value":"poblacion"}},{"kind":"Field","name":{"kind":"Name","value":"provincia"}},{"kind":"Field","name":{"kind":"Name","value":"pais"}},{"kind":"Field","name":{"kind":"Name","value":"estado"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_alta"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_baja"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"documento_identidad"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"profesion"}},{"kind":"Field","name":{"kind":"Name","value":"nacionalidad"}},{"kind":"Field","name":{"kind":"Name","value":"observaciones"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"hasPreviousPage"}},{"kind":"Field","name":{"kind":"Name","value":"totalCount"}}]}}]}}]}}]} as unknown as DocumentNode<ListMembersQuery, ListMembersQueryVariables>;
export const SearchMembersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SearchMembers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"criteria"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"searchMembers"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"criteria"},"value":{"kind":"Variable","name":{"kind":"Name","value":"criteria"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"calle_numero_piso"}},{"kind":"Field","name":{"kind":"Name","value":"codigo_postal"}},{"kind":"Field","name":{"kind":"Name","value":"poblacion"}},{"kind":"Field","name":{"kind":"Name","value":"provincia"}},{"kind":"Field","name":{"kind":"Name","value":"pais"}},{"kind":"Field","name":{"kind":"Name","value":"estado"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_alta"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_baja"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"documento_identidad"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"profesion"}},{"kind":"Field","name":{"kind":"Name","value":"nacionalidad"}},{"kind":"Field","name":{"kind":"Name","value":"observaciones"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}}]} as unknown as DocumentNode<SearchMembersQuery, SearchMembersQueryVariables>;
export const SearchMembersWithoutUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SearchMembersWithoutUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"criteria"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"searchMembersWithoutUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"criteria"},"value":{"kind":"Variable","name":{"kind":"Name","value":"criteria"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"estado"}},{"kind":"Field","name":{"kind":"Name","value":"documento_identidad"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}}]}}]}}]} as unknown as DocumentNode<SearchMembersWithoutUserQuery, SearchMembersWithoutUserQueryVariables>;
export const CreateMemberDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateMember"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateMemberInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createMember"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"calle_numero_piso"}},{"kind":"Field","name":{"kind":"Name","value":"codigo_postal"}},{"kind":"Field","name":{"kind":"Name","value":"poblacion"}},{"kind":"Field","name":{"kind":"Name","value":"provincia"}},{"kind":"Field","name":{"kind":"Name","value":"pais"}},{"kind":"Field","name":{"kind":"Name","value":"estado"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_alta"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_baja"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"document_type"}},{"kind":"Field","name":{"kind":"Name","value":"documento_identidad"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"profesion"}},{"kind":"Field","name":{"kind":"Name","value":"nacionalidad"}},{"kind":"Field","name":{"kind":"Name","value":"observaciones"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}}]} as unknown as DocumentNode<CreateMemberMutation, CreateMemberMutationVariables>;
export const UpdateMemberDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateMember"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateMemberInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateMember"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"calle_numero_piso"}},{"kind":"Field","name":{"kind":"Name","value":"codigo_postal"}},{"kind":"Field","name":{"kind":"Name","value":"poblacion"}},{"kind":"Field","name":{"kind":"Name","value":"provincia"}},{"kind":"Field","name":{"kind":"Name","value":"pais"}},{"kind":"Field","name":{"kind":"Name","value":"estado"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_alta"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_baja"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"document_type"}},{"kind":"Field","name":{"kind":"Name","value":"documento_identidad"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"profesion"}},{"kind":"Field","name":{"kind":"Name","value":"nacionalidad"}},{"kind":"Field","name":{"kind":"Name","value":"observaciones"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateMemberMutation, UpdateMemberMutationVariables>;
export const DeleteMemberDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteMember"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteMember"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<DeleteMemberMutation, DeleteMemberMutationVariables>;
export const ChangeMemberStatusDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ChangeMemberStatus"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"status"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MemberStatus"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"changeMemberStatus"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"status"},"value":{"kind":"Variable","name":{"kind":"Name","value":"status"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"calle_numero_piso"}},{"kind":"Field","name":{"kind":"Name","value":"codigo_postal"}},{"kind":"Field","name":{"kind":"Name","value":"poblacion"}},{"kind":"Field","name":{"kind":"Name","value":"provincia"}},{"kind":"Field","name":{"kind":"Name","value":"pais"}},{"kind":"Field","name":{"kind":"Name","value":"estado"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_alta"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_baja"}},{"kind":"Field","name":{"kind":"Name","value":"fecha_nacimiento"}},{"kind":"Field","name":{"kind":"Name","value":"documento_identidad"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}},{"kind":"Field","name":{"kind":"Name","value":"profesion"}},{"kind":"Field","name":{"kind":"Name","value":"nacionalidad"}},{"kind":"Field","name":{"kind":"Name","value":"observaciones"}},{"kind":"Field","name":{"kind":"Name","value":"telefonos"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"numero_telefono"}}]}}]}}]}}]} as unknown as DocumentNode<ChangeMemberStatusMutation, ChangeMemberStatusMutationVariables>;
export const GetPaymentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPayment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getPayment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}}]}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"payment_date"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"payment_method"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}},{"kind":"Field","name":{"kind":"Name","value":"membership_fee"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"year"}}]}}]}}]}}]} as unknown as DocumentNode<GetPaymentQuery, GetPaymentQueryVariables>;
export const GetMemberPaymentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetMemberPayments"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"memberId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMemberPayments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"memberId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"memberId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}}]}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"payment_date"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"payment_method"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}},{"kind":"Field","name":{"kind":"Name","value":"membership_fee"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"year"}}]}}]}}]}}]} as unknown as DocumentNode<GetMemberPaymentsQuery, GetMemberPaymentsQueryVariables>;
export const GetFamilyPaymentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetFamilyPayments"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"familyId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getFamilyPayments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"familyId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"familyId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}}]}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"payment_date"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"payment_method"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}},{"kind":"Field","name":{"kind":"Name","value":"membership_fee"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"year"}}]}}]}}]}}]} as unknown as DocumentNode<GetFamilyPaymentsQuery, GetFamilyPaymentsQueryVariables>;
export const GetPaymentStatusDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPaymentStatus"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getPaymentStatus"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}]}}]} as unknown as DocumentNode<GetPaymentStatusQuery, GetPaymentStatusQueryVariables>;
export const ListPaymentsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListPayments"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"PaymentFilter"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listPayments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}}]}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"payment_date"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"payment_method"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}},{"kind":"Field","name":{"kind":"Name","value":"membership_fee"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"year"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"hasPreviousPage"}},{"kind":"Field","name":{"kind":"Name","value":"totalCount"}}]}}]}}]}}]} as unknown as DocumentNode<ListPaymentsQuery, ListPaymentsQueryVariables>;
export const RegisterPaymentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RegisterPayment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PaymentInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"registerPayment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}}]}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"payment_date"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"payment_method"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}}]}}]}}]} as unknown as DocumentNode<RegisterPaymentMutation, RegisterPaymentMutationVariables>;
export const UpdatePaymentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdatePayment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PaymentInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updatePayment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}}]}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"payment_date"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"payment_method"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}}]}}]}}]} as unknown as DocumentNode<UpdatePaymentMutation, UpdatePaymentMutationVariables>;
export const ConfirmPaymentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ConfirmPayment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"paymentMethod"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"paymentDate"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Time"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"notes"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"amount"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Float"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"confirmPayment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"paymentMethod"},"value":{"kind":"Variable","name":{"kind":"Name","value":"paymentMethod"}}},{"kind":"Argument","name":{"kind":"Name","value":"paymentDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"paymentDate"}}},{"kind":"Argument","name":{"kind":"Name","value":"notes"},"value":{"kind":"Variable","name":{"kind":"Name","value":"notes"}}},{"kind":"Argument","name":{"kind":"Name","value":"amount"},"value":{"kind":"Variable","name":{"kind":"Name","value":"amount"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"tipo_membresia"}}]}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"payment_date"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"payment_method"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}}]}}]}}]} as unknown as DocumentNode<ConfirmPaymentMutation, ConfirmPaymentMutationVariables>;
export const CancelPaymentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CancelPayment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"reason"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cancelPayment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"reason"},"value":{"kind":"Variable","name":{"kind":"Name","value":"reason"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<CancelPaymentMutation, CancelPaymentMutationVariables>;
export const GetDelinquentReportDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetDelinquentReport"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"DelinquentReportInput"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getDelinquentReport"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"debtors"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"memberId"}},{"kind":"Field","name":{"kind":"Name","value":"familyId"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNumber"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"phone"}},{"kind":"Field","name":{"kind":"Name","value":"status"}}]}},{"kind":"Field","name":{"kind":"Name","value":"family"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"familyName"}},{"kind":"Field","name":{"kind":"Name","value":"primaryMember"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"memberNumber"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"phone"}}]}},{"kind":"Field","name":{"kind":"Name","value":"totalMembers"}}]}},{"kind":"Field","name":{"kind":"Name","value":"pendingPayments"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"daysOverdue"}},{"kind":"Field","name":{"kind":"Name","value":"notes"}}]}},{"kind":"Field","name":{"kind":"Name","value":"totalDebt"}},{"kind":"Field","name":{"kind":"Name","value":"oldestDebtDays"}},{"kind":"Field","name":{"kind":"Name","value":"oldestDebtDate"}},{"kind":"Field","name":{"kind":"Name","value":"lastPaymentDate"}},{"kind":"Field","name":{"kind":"Name","value":"lastPaymentAmount"}}]}},{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalCount"}},{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"hasPreviousPage"}}]}},{"kind":"Field","name":{"kind":"Name","value":"summary"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalDebtors"}},{"kind":"Field","name":{"kind":"Name","value":"individualDebtors"}},{"kind":"Field","name":{"kind":"Name","value":"familyDebtors"}},{"kind":"Field","name":{"kind":"Name","value":"totalDebtAmount"}},{"kind":"Field","name":{"kind":"Name","value":"averageDaysOverdue"}},{"kind":"Field","name":{"kind":"Name","value":"averageDebtPerDebtor"}}]}},{"kind":"Field","name":{"kind":"Name","value":"generatedAt"}}]}}]}}]} as unknown as DocumentNode<GetDelinquentReportQuery, GetDelinquentReportQueryVariables>;
export const HealthCheckDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"HealthCheck"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"health"}}]}}]} as unknown as DocumentNode<HealthCheckQuery, HealthCheckQueryVariables>;
export const GetUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}}]}},{"kind":"Field","name":{"kind":"Name","value":"isActive"}},{"kind":"Field","name":{"kind":"Name","value":"lastLogin"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerified"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerifiedAt"}}]}}]}}]} as unknown as DocumentNode<GetUserQuery, GetUserQueryVariables>;
export const ListUsersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListUsers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"pageSize"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listUsers"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"pageSize"},"value":{"kind":"Variable","name":{"kind":"Name","value":"pageSize"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}}]}},{"kind":"Field","name":{"kind":"Name","value":"isActive"}},{"kind":"Field","name":{"kind":"Name","value":"lastLogin"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerified"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerifiedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"hasPreviousPage"}},{"kind":"Field","name":{"kind":"Name","value":"totalCount"}}]}}]}}]}}]} as unknown as DocumentNode<ListUsersQuery, ListUsersQueryVariables>;
export const CreateUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateUserInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}}]}},{"kind":"Field","name":{"kind":"Name","value":"isActive"}},{"kind":"Field","name":{"kind":"Name","value":"lastLogin"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerified"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerifiedAt"}}]}}]}}]} as unknown as DocumentNode<CreateUserMutation, CreateUserMutationVariables>;
export const UpdateUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateUserInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"member"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"miembro_id"}},{"kind":"Field","name":{"kind":"Name","value":"numero_socio"}},{"kind":"Field","name":{"kind":"Name","value":"nombre"}},{"kind":"Field","name":{"kind":"Name","value":"apellidos"}},{"kind":"Field","name":{"kind":"Name","value":"correo_electronico"}}]}},{"kind":"Field","name":{"kind":"Name","value":"isActive"}},{"kind":"Field","name":{"kind":"Name","value":"lastLogin"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerified"}},{"kind":"Field","name":{"kind":"Name","value":"emailVerifiedAt"}}]}}]}}]} as unknown as DocumentNode<UpdateUserMutation, UpdateUserMutationVariables>;
export const DeleteUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<DeleteUserMutation, DeleteUserMutationVariables>;
export const ResetUserPasswordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ResetUserPassword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newPassword"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"resetUserPassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}},{"kind":"Argument","name":{"kind":"Name","value":"newPassword"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newPassword"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"error"}}]}}]}}]} as unknown as DocumentNode<ResetUserPasswordMutation, ResetUserPasswordMutationVariables>;