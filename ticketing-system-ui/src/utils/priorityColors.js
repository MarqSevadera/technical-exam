/**
 * Utility functions for ticket priority color mapping
 * 
 * Consistent priority system across the application:
 * Priority 1 (Critical): Red - Most urgent tickets requiring immediate attention
 * Priority 2 (High): Dark Orange - Important tickets with tight deadlines  
 * Priority 3 (Medium): Orange/Yellow - Standard tickets with normal timeline
 * Priority 4 (Low): Blue - Less urgent tickets that can be scheduled flexibly
 * Priority 5 (Lowest): Green - Nice-to-have tickets with no time pressure
 * 
 * Resolved tickets: Always shown in muted green regardless of original priority
 */

/**
 * Get priority-based colors for tickets
 * @param {number} priority - Ticket priority (1-5, where 1 is highest)
 * @param {boolean} isResolved - Whether the ticket is resolved
 * @returns {object} Color configuration object
 */
export const getPriorityColors = (priority = 3, isResolved = false) => {
  // Priority-based color mapping (1 = highest priority, 5 = lowest)
  let backgroundColor;
  let borderColor;
  
  switch (priority) {
    case 1:
      backgroundColor = '#dc2626'; // Critical - Red
      borderColor = '#991b1b';
      break;
    case 2:
      backgroundColor = '#ea580c'; // High - Dark Orange
      borderColor = '#c2410c';
      break;
    case 3:
      backgroundColor = '#f59e0b'; // Medium - Orange/Yellow
      borderColor = '#d97706';
      break;
    case 4:
      backgroundColor = '#2563eb'; // Low - Blue
      borderColor = '#1d4ed8';
      break;
    case 5:
      backgroundColor = '#059669'; // Lowest - Green
      borderColor = '#047857';
      break;
    default:
      backgroundColor = '#6b7280'; // Unknown - Gray
      borderColor = '#4b5563';
  }
  
  // Override colors for resolved tickets (keep them green but muted)
  if (isResolved) {
    backgroundColor = '#10b981';
    borderColor = '#059669';
  }
  
  return {
    backgroundColor,
    borderColor,
  };
};

/**
 * Get Material-UI chip color for priority
 * @param {number} priority - Ticket priority (1-5)
 * @returns {string} MUI chip color variant
 */
export const getPriorityChipColor = (priority = 3) => {
  switch (priority) {
    case 1:
      return "error";    // Critical - Red (matches calendar red)
    case 2:
      return "warning";  // High - Orange (matches calendar orange)
    case 3:
      return "warning";  // Medium - Orange/Yellow (matches calendar yellow)
    case 4:
      return "info";     // Low - Blue (matches calendar blue)
    case 5:
      return "success";  // Lowest - Green (matches calendar green)
    default:
      return "default";  // Unknown - Gray
  }
};

/**
 * Get priority label text
 * @param {number} priority - Ticket priority (1-5)
 * @returns {string} Human-readable priority label
 */
export const getPriorityLabel = (priority = 3) => {
  switch (priority) {
    case 1:
      return "Critical";
    case 2:
      return "High";
    case 3:
      return "Medium";
    case 4:
      return "Low";
    case 5:
      return "Lowest";
    default:
      return "Unknown";
  }
};

/**
 * Get status chip color
 * @param {string} status - Ticket status
 * @returns {string} MUI chip color variant
 */
export const getStatusChipColor = (status) => {
  switch (status) {
    case "OPEN":
      return "primary";
    case "RESOLVED":
      return "success";
    default:
      return "default";
  }
};

/**
 * Get priority styling for calendar events
 * @param {number} priority - Ticket priority (1-5)
 * @param {boolean} isResolved - Whether the ticket is resolved
 * @returns {object} Style object for calendar events
 */
export const getPriorityCalendarStyle = (priority = 3, isResolved = false) => {
  const colors = getPriorityColors(priority, isResolved);
  
  return {
    backgroundColor: colors.backgroundColor,
    borderColor: colors.borderColor,
    opacity: isResolved ? 0.6 : 1,
    color: 'white',
    border: `2px solid ${colors.borderColor}`,
    borderRadius: '6px',
    textDecoration: isResolved ? 'line-through' : 'none',
    fontWeight: priority <= 2 ? 'bold' : 'normal',
    fontSize: priority === 1 ? '0.9rem' : '0.85rem',
    boxShadow: priority <= 2 ? '0 2px 4px rgba(0,0,0,0.2)' : 'none',
  };
};