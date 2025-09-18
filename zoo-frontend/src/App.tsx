import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Layout from "./components/Layout/Layout";
import Animals from "./features/animals/Animals";
import Login from "./features/login/Login";
import ProtectedRoute from "./components/Auth/ProtectedRoute";
import Specimens from "./features/specimens/Specimens";
import Exports from "./features/export/Exports";
import Users from "./features/users/Users";

import { USER_ROLES } from "./features/users/userTypes";
import { AuthProvider } from "./contexts/AuthContext/AuthContext.js";
import { LanguageProvider } from "./contexts/LanguageContext/LanguageContext.js";
import "./i18n/config.js";

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="App">
            <Toaster position="bottom-right" />
            <Routes>
              <Route path="login" element={<Login />} />
              <Route path="/" element={<Layout />}>
                <Route index element={<Navigate to="/animals" replace />} />
                <Route path="animals" element={<Animals />} />
                <Route
                  path="specimens"
                  element={
                    <ProtectedRoute
                      requiredRole={[
                        USER_ROLES.EMPLOYEE,
                        USER_ROLES.MANAGER,
                        USER_ROLES.ADMIN,
                      ]}
                    >
                      <Specimens />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="exports"
                  element={
                    <ProtectedRoute
                      requiredRole={[
                        USER_ROLES.EMPLOYEE,
                        USER_ROLES.MANAGER,
                        USER_ROLES.ADMIN,
                      ]}
                    >
                      <Exports />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="users"
                  element={
                    <ProtectedRoute
                      requiredRole={[
                        USER_ROLES.EMPLOYEE,
                        USER_ROLES.MANAGER,
                        USER_ROLES.ADMIN,
                      ]}
                    >
                      <Users />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="*"
                  element={
                    <div className="flex items-center justify-center h-full w-full text-2xl font-semibold mt-5">
                      404 - Page Not Found
                    </div>
                  }
                />
              </Route>
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
