import { useAnimals } from "./useAnimals";
import { ANIMAL_CATEGORIES, ANIMAL_DIET_TYPES } from "./animalTypes";
import { USER_ROLES } from "../users/userTypes";
import { hasEmployeeAccess } from "../../utils/authUtils";
import { ActionButtons } from "../../components/ActionButtons/ActionButtons";
import { AddButton } from "../../components/AddButton/AddButton";
import { EmptyState } from "../../components/EmptyState/EmptyState";
import { FormModal, FormModalActions } from "../../components/FromModal/FormModal";
import { SearchFilter } from "../../components/SearchFilter/SearchFilter";

const Animals = () => {
  const {
    hasRole,
    t,
    filteredAnimals,
    loading,
    showModal,
    editingAnimal,
    filters,
    sortBy,
    sortOrder,
    showFilters,
    sortOptions,
    register,
    handleSubmit,
    errors,
    setShowFilters,
    setSortBy,
    setSortOrder,
    openModal,
    closeModal,
    onSubmit,
    handleFilterChange,
    clearFilters,
    handleDelete,
  } = useAnimals();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">{t("common.loading")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            {t("animals.title")}
          </h1>
        </div>
        {(hasRole(USER_ROLES.EMPLOYEE) ||
          hasRole(USER_ROLES.MANAGER) ||
          hasRole(USER_ROLES.ADMIN)) && (
          <AddButton
            onClick={() => openModal()}
            label={t("animals.addAnimal")}
          />
        )}
      </div>

      {/* Search and Filters */}
      <SearchFilter
        searchValue={filters.search}
        onSearchChange={(value) => handleFilterChange("search", value)}
        searchPlaceholder={t("animals.searchPlaceholder")}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters(!showFilters)}
        filterToggleLabel={t("common.advancedFilters")}
        sortBy={sortBy}
        sortOrder={sortOrder}
        sortOptions={sortOptions}
        onSortByChange={setSortBy}
        onSortOrderChange={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
        sortByLabel={t("common.sortBy")}
        ascendingLabel={t("common.ascending")}
        descendingLabel={t("common.descending")}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              {t("animals.category")}
            </label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange("category", e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">{t("animals.filterByCategory")}</option>
              {ANIMAL_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {t(`animals.${category.toLowerCase()}`)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              {t("animals.species")}
            </label>
            <input
              type="text"
              placeholder={t("animals.filterBySpecies")}
              value={filters.species}
              onChange={(e) => handleFilterChange("species", e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              {t("animals.diet")}
            </label>
            <select
              value={filters.diet}
              onChange={(e) => handleFilterChange("diet", e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">{t("animals.filterByDiet")}</option>
              {ANIMAL_DIET_TYPES.map((diet) => (
                <option key={diet} value={diet}>
                  {t(`animals.${diet.toLowerCase()}`)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              {t("animals.habitat")}
            </label>
            <input
              type="text"
              placeholder={t("animals.filterByHabitat")}
              value={filters.habitat}
              onChange={(e) => handleFilterChange("habitat", e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="col-span-full flex justify-between items-center pt-2">
            <button
              onClick={clearFilters}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              {t("common.clearAllFilters")}
            </button>
            <span className="text-xs text-gray-500">
              {t("common.showing")} {filteredAnimals.length}{" "}
              {t("animals.title").toLowerCase()}
            </span>
          </div>
        </div>
      </SearchFilter>

      {/* Animals List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {filteredAnimals.length === 0 ? (
          <EmptyState
            icon="🦁"
            title={t("common.noData")}
            description={t("animals.noAnimalsMatch")}
            action={{
              label: t("animals.clearFiltersToSeeAll"),
              onClick: clearFilters,
            }}
          />
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t("animals.species")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t("animals.category")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t("animals.diet")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t("animals.habitat")}
                    </th>
                    {hasEmployeeAccess(hasRole) && (
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t("common.actions")}
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredAnimals.map((animal) => (
                    <tr
                      key={animal.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {animal.species}
                        </div>
                        {animal.description && (
                          <div className="text-sm text-gray-500 max-w-xs">
                            {animal.description}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                          {t(`${animal.category}`)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          {t(`${animal.diet}`)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {animal.habitat}
                      </td>
                      {(hasRole(USER_ROLES.EMPLOYEE) ||
                        hasRole(USER_ROLES.MANAGER) ||
                        hasRole(USER_ROLES.ADMIN)) && (
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <ActionButtons
                            onEdit={() => openModal(animal)}
                            onDelete={() => handleDelete(animal.id)}
                            editTooltip={t("animals.editTooltip")}
                            deleteTooltip={t("animals.deleteTooltip")}
                            variant="desktop"
                          />
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="block md:hidden space-y-4">
              {filteredAnimals.map((animal) => (
                <div
                  key={animal.id}
                  className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900">
                        {animal.species}
                      </h3>
                      {animal.description && (
                        <p className="text-sm text-gray-500 mt-1">
                          {animal.description}
                        </p>
                      )}
                    </div>
                    {hasEmployeeAccess(hasRole) && (
                      <ActionButtons
                        onEdit={() => openModal(animal)}
                        onDelete={() => handleDelete(animal.id)}
                        editTooltip={t("animals.editTooltip")}
                        deleteTooltip={t("animals.deleteTooltip")}
                        variant="mobile"
                      />
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 font-medium">
                        {t("animals.category")}:
                      </span>
                      <div className="mt-1">
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          {t(`${animal.category}`)}
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-500 font-medium">
                        {t("animals.diet")}:
                      </span>
                      <div className="mt-1">
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                          {t(`${animal.diet}`)}
                        </span>
                      </div>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-500 font-medium">
                        {t("animals.habitat")}:
                      </span>
                      <div className="mt-1 text-gray-900">{animal.habitat}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Modal - Only shown for employees */}
      <FormModal
        isOpen={showModal && hasEmployeeAccess(hasRole)}
        onClose={closeModal}
        title={editingAnimal ? t("animals.editAnimal") : t("animals.addAnimal")}
      >

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {t("animals.species")}
                </label>
                <input
                  {...register("species", {
                    required: t("validation.speciesRequired"),
                  })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {errors.species && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.species?.message as string}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {t("animals.category")}
                </label>
                <select
                  {...register("category", {
                    required: t("validation.categoryRequired"),
                  })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">{t("animals.selectCategory")}</option>
                  {ANIMAL_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {t(`animals.${category.toLowerCase()}`)}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.category?.message as string}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {t("animals.diet")}
                </label>
                <select
                  {...register("diet", {
                    required: t("validation.dietRequired"),
                  })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">{t("animals.selectDiet")}</option>
                  {ANIMAL_DIET_TYPES.map((diet) => (
                    <option key={diet} value={diet}>
                      {t(`animals.${diet.toLowerCase()}`)}
                    </option>
                  ))}
                </select>
                {errors.diet && (
                  <p className="mt-1 text-sm text-red-600">
                    {String(errors.diet?.message)}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {t("animals.habitat")}
                </label>
                <input
                  {...register("habitat", {
                    required: t("validation.habitatRequired"),
                  })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {errors.habitat && (
                  <p className="mt-1 text-sm text-red-600">
                    {String(errors.habitat?.message)}
                  </p>
                )}
              </div>

              <FormModalActions
                onCancel={closeModal}
                cancelLabel={t("common.cancel")}
                submitLabel={t("common.save")}
              />
            </form>
      </FormModal>
    </div>
  );
};

export default Animals;
