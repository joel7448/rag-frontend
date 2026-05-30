export const sourceApi = {
  upload: async (
    name: string,
    file: File
  ) => {
    console.log(name);
    console.log(file);

    return {
      success: true,
    };
  },
};