export const BASE_URL = "http://localhost:3000/";

export const apiPaths = {
  user: {
    register: "api/user/register",
    login: "api/user/login",
    getProfile: "api/user/get-profile",
    uploadImage:"api/user/upload-photo"
  },
  income: {
    add: "api/income/add-income",
    all: "api/income/all-incomes",
    delete: (id) => `api/income/delete/${id}`,
  },
  expense: {
    add: "api/expense/add-expense",
    all: "api/expense/all-expenses",
    delete: (id) => `api/expense/delete/${id}`,
  },
  dashboard:{
    all:"api/dashboard/get-data"
  }
};
