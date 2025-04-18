import { cmsApi } from "../../../../../../../../store/api/cmsApi";
import { AdminI, AdminRoleI, ChangeAdminParams } from "../model/types";


const AdminTableApi = cmsApi.injectEndpoints({
  endpoints: (build) => ({
    getAllAdmins: build.query<AdminI[], void>({
      query: () =>{ 
        return {
          url: '/api/allAdmin',
          method: 'GET',
        }; 
      },
    }),
    getAllRoles: build.query<AdminRoleI[], void>({
      query: () =>{ 
        return {
          url: '/api/getAllRoles',
          method: 'GET',
        }; 
      },
    }),
    getAdminRoles: build.query<AdminRoleI[], number>({
      query: (adminId) => ({
        url: '/api/getAdminRoles',
        method: 'GET',
        params: { adminId },
      }),
    }),
    changeAdminRole: build.mutation<string, ChangeAdminParams>({
      query: (params) =>{ 
        return {
          url: '/api/changeAdminRole',
          method: 'POST',
          params,
          headers: {
            'Content-Type': 'application/json',
          },
        }; 
      },
    }),
    deleteAdmin: build.mutation<string, number>({
      query: (adminId) => ({
        url: `/api/deleteAdmin/`,
        method: 'DELETE',
        params: {adminId},
        responseHandler: (response) => response.text(),
      }),
    }),
  }),
});

export const { 
   useGetAllAdminsQuery,
   useGetAdminRolesQuery,
   useGetAllRolesQuery,
   useChangeAdminRoleMutation,
   useDeleteAdminMutation,
} = AdminTableApi;
