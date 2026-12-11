import { baseApi } from './baseApi';

export const brandingApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Branding
        // Read-only endpoint: no tag type is needed because nothing can invalidate it.
        getBranding: builder.query({
            query: () => '/public/branding'
        })
    })
});

export const {
    useGetBrandingQuery
} = brandingApi;
