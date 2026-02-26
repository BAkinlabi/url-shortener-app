export const validateUrl = (url: string): boolean => {
     try {
       new URL(url);
       return true;
     } catch {
       return false;
     }
   };

   export const getErrorMessage = (error: unknown): string => {
     if (typeof error === 'string') return error;
     if (error && typeof error === 'object' && 'message' in error) {
       return String(error.message);
     }
     return 'An unexpected error occurred';
   };