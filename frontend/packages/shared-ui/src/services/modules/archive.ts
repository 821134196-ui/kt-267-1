import { api } from '../api';
import type {
  Allergen,
  ApiResponse,
  Child,
  Class,
  EmergencyContact,
  Kindergarten,
  MedicationNote,
  PageParams,
  PaginatedData,
  Parent,
  Teacher,
  TeacherClass,
} from '../../types';

const BASE_PATH = '/archive';

export const archiveApi = {
  getKindergarten: async (): Promise<ApiResponse<Kindergarten>> => {
    return api.get<Kindergarten>(`${BASE_PATH}/kindergarten`);
  },

  updateKindergarten: async (
    data: Partial<Kindergarten>
  ): Promise<ApiResponse<Kindergarten>> => {
    return api.put<Kindergarten>(`${BASE_PATH}/kindergarten`, data);
  },

  getClasses: async (
    params?: PageParams & { kindergartenId?: string; teacherId?: string }
  ): Promise<ApiResponse<PaginatedData<Class>>> => {
    return api.get<PaginatedData<Class>>(`${BASE_PATH}/classes`, { params });
  },

  getAllClasses: async (): Promise<ApiResponse<Class[]>> => {
    return api.get<Class[]>(`${BASE_PATH}/classes/all`);
  },

  createClass: async (
    data: Omit<Class, 'id' | 'createdAt' | 'updatedAt' | 'children' | 'teacherClasses'>
  ): Promise<ApiResponse<Class>> => {
    return api.post<Class>(`${BASE_PATH}/classes`, data);
  },

  updateClass: async (
    id: string,
    data: Partial<Omit<Class, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<ApiResponse<Class>> => {
    return api.put<Class>(`${BASE_PATH}/classes/${id}`, data);
  },

  deleteClass: async (id: string): Promise<ApiResponse<{ success: boolean }>> => {
    return api.delete<{ success: boolean }>(`${BASE_PATH}/classes/${id}`);
  },

  getClassChildren: async (classId: string): Promise<ApiResponse<Child[]>> => {
    return api.get<Child[]>(`${BASE_PATH}/classes/${classId}/children`);
  },

  getChildren: async (
    params?: PageParams & {
      classId?: string;
      name?: string;
      gender?: string;
    }
  ): Promise<ApiResponse<PaginatedData<Child>>> => {
    return api.get<PaginatedData<Child>>(`${BASE_PATH}/children`, { params });
  },

  createChild: async (
    data: Omit<
      Child,
      | 'id'
      | 'inviteCode'
      | 'createdAt'
      | 'updatedAt'
      | 'deletedAt'
      | 'class'
      | 'guardianChildren'
      | 'allergens'
      | 'medicationNotes'
      | 'emergencyContacts'
    >
  ): Promise<ApiResponse<Child>> => {
    return api.post<Child>(`${BASE_PATH}/children`, data);
  },

  getChildDetail: async (id: string): Promise<ApiResponse<Child>> => {
    return api.get<Child>(`${BASE_PATH}/children/${id}`);
  },

  updateChild: async (
    id: string,
    data: Partial<Omit<Child, 'id' | 'inviteCode' | 'createdAt' | 'updatedAt' | 'deletedAt'>>
  ): Promise<ApiResponse<Child>> => {
    return api.put<Child>(`${BASE_PATH}/children/${id}`, data);
  },

  addGuardian: async (
    childId: string,
    data: { parentId: string; relation: string; isPrimary?: boolean }
  ): Promise<ApiResponse<{ success: boolean }>> => {
    return api.post<{ success: boolean }>(`${BASE_PATH}/children/${childId}/guardians`, data);
  },

  removeGuardian: async (
    childId: string,
    guardianId: string
  ): Promise<ApiResponse<{ success: boolean }>> => {
    return api.delete<{ success: boolean }>(
      `${BASE_PATH}/children/${childId}/guardians/${guardianId}`
    );
  },

  addAllergen: async (
    childId: string,
    data: Omit<Allergen, 'id' | 'childId' | 'createdAt' | 'updatedAt'>
  ): Promise<ApiResponse<Allergen>> => {
    return api.post<Allergen>(`${BASE_PATH}/children/${childId}/allergens`, data);
  },

  removeAllergen: async (
    childId: string,
    allergenId: string
  ): Promise<ApiResponse<{ success: boolean }>> => {
    return api.delete<{ success: boolean }>(
      `${BASE_PATH}/children/${childId}/allergens/${allergenId}`
    );
  },

  addMedicationNote: async (
    childId: string,
    data: Omit<MedicationNote, 'id' | 'childId' | 'createdAt' | 'updatedAt'>
  ): Promise<ApiResponse<MedicationNote>> => {
    return api.post<MedicationNote>(
      `${BASE_PATH}/children/${childId}/medication-notes`,
      data
    );
  },

  removeMedicationNote: async (
    childId: string,
    noteId: string
  ): Promise<ApiResponse<{ success: boolean }>> => {
    return api.delete<{ success: boolean }>(
      `${BASE_PATH}/children/${childId}/medication-notes/${noteId}`
    );
  },

  addEmergencyContact: async (
    childId: string,
    data: Omit<EmergencyContact, 'id' | 'childId' | 'createdAt'>
  ): Promise<ApiResponse<EmergencyContact>> => {
    return api.post<EmergencyContact>(
      `${BASE_PATH}/children/${childId}/emergency-contacts`,
      data
    );
  },

  removeEmergencyContact: async (
    childId: string,
    contactId: string
  ): Promise<ApiResponse<{ success: boolean }>> => {
    return api.delete<{ success: boolean }>(
      `${BASE_PATH}/children/${childId}/emergency-contacts/${contactId}`
    );
  },

  getTeachers: async (
    params?: PageParams & { classId?: string; name?: string }
  ): Promise<ApiResponse<PaginatedData<Teacher>>> => {
    return api.get<PaginatedData<Teacher>>(`${BASE_PATH}/teachers`, { params });
  },

  getAllTeachers: async (): Promise<ApiResponse<Teacher[]>> => {
    return api.get<Teacher[]>(`${BASE_PATH}/teachers/all`);
  },

  createTeacher: async (
    data: {
      username: string;
      password: string;
      phone?: string;
      email?: string;
      employeeNo?: string;
      subject?: string;
      classAssignments?: Array<{ classId: string; isHead?: boolean }>;
    }
  ): Promise<ApiResponse<Teacher>> => {
    return api.post<Teacher>(`${BASE_PATH}/teachers`, data);
  },

  updateTeacher: async (
    id: string,
    data: {
      employeeNo?: string;
      subject?: string;
      classAssignments?: Array<{ classId: string; isHead?: boolean }>;
    }
  ): Promise<ApiResponse<Teacher>> => {
    return api.put<Teacher>(`${BASE_PATH}/teachers/${id}`, data);
  },

  getParents: async (
    params?: PageParams & { childId?: string; phone?: string }
  ): Promise<ApiResponse<PaginatedData<Parent>>> => {
    return api.get<PaginatedData<Parent>>(`${BASE_PATH}/parents`, { params });
  },
};

export default archiveApi;
