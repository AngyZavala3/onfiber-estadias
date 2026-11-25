// src/modules/clients/ClientsPage.tsx
import { useClients } from './hooks/useClients';
import { useClientFilters } from './hooks/useClientFilters';
import { useClientModals } from './hooks/useClientModals';
import { useClientEditor } from './hooks/useClientEditor';
import { usePayments } from './hooks/usePayments';
import { ClientFilters } from './components/ClientFilters/ClientFilters';
import { ClientTable } from './components/ClientTable/ClientTable';
import { AddClientModal } from './components/AddClientModal/AddClientModal';
import { ClientFile } from './components/ClientFile/ClientFile';
import { EditClientModal } from './components/EditClientModal/EditClientModal';
import './ClientsPage.css';

export function ClientsPage() {
  const { clients, loading, reloadClients } = useClients();
  const {
    isEditOpen,
    clientToEdit,
    handleOpenEditModal,
    handleCloseEditModal,
    handleSaveClient,
  } = useClientEditor(reloadClients);
  const { payments } = usePayments();
  const {
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    filteredClients,
  } = useClientFilters(clients);
  const {
    isModalOpen,
    openAddModal,
    closeAddModal,
    isFileOpen,
    selectedClient,
    handleOpenClientFile,
    handleCloseClientFile,
  } = useClientModals();

  return (
    <div className="clients-page-container">
      {/* Encabezado */}
      <header className="clients-page-header">
        <div>
          <h2>Directorio de Clientes</h2>
          <p>Base de datos de los clientes.</p>
        </div>
        <button className="btn-add-client" onClick={openAddModal}>
          + Registrar Nuevo Cliente
        </button>
      </header>

      {/* Filtros */}
      <ClientFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
      />

      {/* Tabla de Clientes */}
      {loading ? (
        <div className="clients-loading-container">Cargando directorio de clientes...</div>
      ) : (
        <ClientTable
          clients={filteredClients}
          onViewFile={handleOpenClientFile}
          onEditClient={handleOpenEditModal}
        />
      )}

      {/* Modales */}
      <AddClientModal
        isOpen={isModalOpen}
        onClose={closeAddModal}
        onClientAdded={reloadClients}
      />

      <ClientFile
        isOpen={isFileOpen}
        onClose={handleCloseClientFile}
        client={selectedClient}
        paymentsList={payments}
      />

      <EditClientModal
        isOpen={isEditOpen}
        onClose={handleCloseEditModal}
        client={clientToEdit}
        onSave={handleSaveClient}
      />
    </div>
  );
}

export default ClientsPage;