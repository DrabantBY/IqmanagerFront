import { cmsApi } from '../../../../../../store/api/cmsApi';
import { Category } from '../../../../../../store/Categories/categoriesSlice';
import { NewCategoryI, Template, TemplatesResponse } from '../model/types/Category';


const CMSCategoriesApi = cmsApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllCmsCategories: builder.query<Category[], { parentId?: number }>({
      query: (args) =>
        `/api/getCategory?${args.parentId ? `parentId=${args.parentId}` : `parentId=0`}`,
      providesTags: ['Categories'],
    }),

    getTemplates: builder.query<TemplatesResponse[], void>({
      query: () => ({
        url: `/api/getTemplates`,
      }),
      transformResponse: (response: Template[]) =>
        response.map((item) => ({
          value: item.id,
          label: item.name,
        })),
    }),
    getNotFinalsCategory: builder.query<Category[][], void>({
      query: () => ({
        url: `/api/notFinalsCategory`,
      }),
    }),

    updateCategory: builder.mutation<string, Category>({
      query(arg) {
        return {
          url: `/api/updateCategory`,
          method: 'POST',
          body: arg,
          responseHandler: (response) => response.text(),
        };
      },
      // invalidatesTags: ['Categories'],
    }),

    updateCategoryImage: builder.mutation<string, FormData>({
      query(arg) {
        return {
          url: `/api/updateCategoryImage`,
          method: 'POST',
          body: arg,
          responseHandler: (response) => response.text(),
        };
      },
      invalidatesTags: ['Categories'],
    }),

    updateTemplateInCategory: builder.mutation<
      string,
      { categoryId: number; templateId: number }
    >({
      query(arg) {
        return {
          url: `/api/setCategoryTemplate`,
          method: 'POST',
          params: {
            categoryId: arg.categoryId,
            templateId: arg.templateId,
          },
          responseHandler: (response) => response.text(),
        };
      },
      invalidatesTags: ['Categories'],
    }),

    createCategory: builder.mutation<
      number, 
      NewCategoryI
      >({
        query(params){
          return {
            url: '/api/newCategory',
            method: 'POST',
            body: params,
            responseHandler: (response) => response.text(),
          }
        },
    }),

    createTemplate: builder.mutation<
    string, 
    NewCategoryI
    >({
      query(params){
        return {
          url: '/api/newTemplate',
          method: 'POST',
          body: params,
          responseHandler: (response) => response.text(),
        }
      },
      invalidatesTags: ['Categories'],
    }),

    setCategoryRelationShip: builder.mutation<
    string, 
    {categoryId: number, parentId: number }
    >({
      query(params){
        return {
          url: '/api/setCategoryRelationShip',
          method: 'POST',
          params,
          responseHandler: (response) => response.text(),
        }
      },
      // invalidatesTags: ['Categories'],
    }),

    setCategoryTemplate: builder.mutation<
    string, 
    {categoryId: number, templateId: number }
    >({
      query(params){
        return {
          url: '/api/setCategoryTemplate',
          method: 'POST',
          params,
          responseHandler: (response) => response.text(),
        }
      },
      // invalidatesTags: ['Categories'],
    }),

    templateCategoryLink: builder.mutation<
    string, 
    {categoryId: number, templateId: number }
    >({
      query(params){
        return {
          url: '/api/templateCategoryLink',
          method: 'POST',
          params,
          responseHandler: (response) => response.text(),
        }
      },
      invalidatesTags: ['Categories'],
    }),

    deleteCategory: builder.mutation<
    string, 
    {id: number}
    >({
      query(params){
        return {
          url: '/api/deleteCategory',
          method: 'DELETE',
          params,
          responseHandler: (response) => response.text(),
        }
      },
      invalidatesTags: ['Categories'],
    }),
  }),
  overrideExisting: true,
});


export const { 
  useGetAllCmsCategoriesQuery, 
  useGetNotFinalsCategoryQuery,
  useGetTemplatesQuery, 
  useUpdateCategoryMutation, 
  useUpdateCategoryImageMutation, 
  useUpdateTemplateInCategoryMutation,
  useCreateCategoryMutation, 
  useCreateTemplateMutation,
  useSetCategoryRelationShipMutation,
  useSetCategoryTemplateMutation,
  useTemplateCategoryLinkMutation,
  useDeleteCategoryMutation,
} =
  CMSCategoriesApi;
