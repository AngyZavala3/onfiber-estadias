/* src/modules/calendar/components/CalendarLeftSidebar/CalendarLeftSidebar.tsx */
import React from 'react';
import { EditorInfo } from '../EditorInfo/EditorInfo';
import { UpcomingList } from '../UpcomingList/UpcomingList';
import { MiniCalendar } from '../MiniCalendar/MiniCalendar';
import { type Ticket } from '../../types/calendar.types';
import './CalendarLeftSidebar.css';

interface CalendarLeftSidebarProps {
  supportOptions: string[];
  selectedSupport: string;
  onSelectSupport: (support: string) => void;
  technicianOptions: string[];
  technicianFilter: string;
  onSelectTechnician: (tech: string) => void;
  filteredTickets: Ticket[];
  selectedDate: Date | null;
  onSelectDate: (date: Date | null) => void;
}

export const CalendarLeftSidebar: React.FC<CalendarLeftSidebarProps> = ({
  supportOptions,
  selectedSupport,
  onSelectSupport,
  technicianOptions,
  technicianFilter,
  onSelectTechnician,
  filteredTickets,
  selectedDate,
  onSelectDate,
}) => {
  return (
    <div className="left-column">
      {/* Filtro por personal de soporte */}
      <EditorInfo
        supportOptions={supportOptions}
        selectedSupport={selectedSupport}
        onSelectSupport={onSelectSupport}
      />

      {/* Filtro por técnicos con el diseño unificado */}
      <div className="technician-filter-card">
        <h4>Técnicos</h4>
        <div className="field-group">
          <label>Ver por técnico</label>
          <select
            value={technicianFilter}
            onChange={(e) => onSelectTechnician(e.target.value)}
            className="input-field select-field"
          >
            <option value="ALL">Todos los Técnicos</option>
            {technicianOptions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Próximos eventos y mini calendario */}
      <UpcomingList tickets={filteredTickets} />
      <MiniCalendar selectedDate={selectedDate} onSelectDate={onSelectDate} />
    </div>
  );
};