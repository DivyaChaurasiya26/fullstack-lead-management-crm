const LeadTable = ({
  leads,
  onDelete,
  onStatusChange,
  onEdit, 
}) => {
  return (
    <table
      border="1"
      cellPadding="10"
      width="100%"
    >
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Company</th>
          <th>Status</th>
          <th>Notes</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {leads.map((lead) => (
          <tr key={lead._id}>
            <td>{lead.name}</td>

            <td>{lead.email}</td>

            <td>{lead.phone}</td>

            <td>{lead.company}</td>

            <td>
              <select
                value={lead.status}
                onChange={(e) =>
                  onStatusChange(
                    lead._id,
                    e.target.value
                  )
                }
              >
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
                <option>Converted</option>
                <option>Lost</option>
              </select>
            </td>

            <td>{lead.notes}</td>

            <td>
  <button
    onClick={() =>
      onEdit(lead)
    }
  >
    Edit
  </button>

  <button
    onClick={() =>
      onDelete(lead._id)
    }
  >
    Delete
  </button>
</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default LeadTable;