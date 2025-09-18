import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { userService } from "../users/userService";
import { USER_ROLES, type User, type CreateUserData } from "../users/userTypes";
import type { RoleBadgeColors } from "../../types/componentTypes";
import { useLanguageContext } from "../../contexts/LanguageContext/LanguageContext";

export function useUser() {
  const { t } = useLanguageContext();
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [filters, setFilters] = useState({
    search: "",
    role: "",
  });
  const [showFilters, setShowFilters] = useState(false);
  const [availableRoles, setAvailableRoles] = useState<
    { id: number; name: string }[]
  >([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateUserData>();

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, []);

  useEffect(() => {
    const filtered = userService.filterUsers(users, filters);
    setFilteredUsers(filtered);
  }, [users, filters]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await userService.getUsers();
      setUsers(data || []);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error(t("common.error"));
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchRoles = async () => {
    try {
      const roles = await userService.getRoles();
      setAvailableRoles(roles || []);
    } catch (error) {
      console.error("Error fetching roles:", error);
    }
  };

  const handleFilterChange = (field: keyof typeof filters, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      role: "",
    });
  };

  const openModal = (user: User | null = null) => {
    setEditingUser(user);
    if (user) {
      reset({
        username: user.username,
        email: user.email,
        role: user.role.name,
      });
    } else {
      // Use the first available role as default (likely EMPLOYEE)
      const defaultRole = Array.isArray(availableRoles)
        ? availableRoles.find((role) => role.name === USER_ROLES.EMPLOYEE) ||
          availableRoles[0]
        : null;
      reset({
        username: "",
        email: "",
        role: defaultRole?.name || "",
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingUser(null);
    reset();
  };

  const onSubmit = async (data: CreateUserData) => {
    try {
      // Find the role object that matches the selected role name
      if (!Array.isArray(availableRoles) || availableRoles.length === 0) {
        toast.error(t("users.rolesNotLoaded"));
        return;
      }

      const selectedRole = availableRoles.find(
        (role) => role.name === data.role
      );
      if (!selectedRole) {
        toast.error(t("users.invalidRoleSelected"));
        return;
      }

      // Transform data to match backend expected structure
      const userData = {
        username: data.username,
        email: data.email,
        password: data.password,
        role: {
          id: selectedRole.id,
          name: selectedRole.name,
        },
      };

      if (editingUser) {
        const updated = await userService.updateUser(editingUser.id, userData);
        setUsers((prev) =>
          prev.map((user) => (user.id === editingUser.id ? updated : user))
        );
        toast.success(t("common.success"));
      } else {
        const created = await userService.createUser(userData);
        setUsers((prev) => [...prev, created]);
        toast.success(t("common.success"));
      }
      closeModal();
    } catch (error) {
      console.error("Error saving user:", error);
      toast.error(t("common.error"));
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm(t("users.deleteConfirm"))) {
      try {
        await userService.deleteUser(id);
        setUsers((prev) => prev.filter((user) => user.id !== id));
        toast.success(t("common.success"));
      } catch (error) {
        console.error("Error deleting user:", error);
        toast.error(t("common.error"));
      }
    }
  };

  const getRoleBadgeColor = (role: string) => {
    const colors: RoleBadgeColors = {
      EMPLOYEE: "bg-blue-100 text-blue-800",
      MANAGER: "bg-green-100 text-green-800",
      ADMIN: "bg-red-100 text-red-800",
    };
    return colors[role] || "bg-gray-100 text-gray-800";
  };

  return {
    t,
    users,
    filteredUsers,
    loading,
    showModal,
    editingUser,
    filters,
    showFilters,
    roles: availableRoles,
    rolesLoaded: Array.isArray(availableRoles) && availableRoles.length > 0,
    register,
    handleSubmit,
    errors,
    setShowFilters,
    openModal,
    closeModal,
    onSubmit,
    handleFilterChange,
    clearFilters,
    handleDelete,
    getRoleBadgeColor,
  };
}
