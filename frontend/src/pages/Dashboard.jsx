import { useEffect, useState } from "react";

import {
  getLeads ,
   createLead,
  deleteLead,
  updateLead,
  searchLeads , 
} from "../api/leadApi";

import LeadForm from "../components/LeadForm";
import LeadTable from "../components/LeadTable";
import SearchBar from "../components/SearchBar";


const Dashboard = () => {
  const [sortBy, setSortBy] =
  useState("latest");
const [statusFilter, setStatusFilter] =
  useState("All");

const [currentPage, setCurrentPage] =
  useState(1);

const leadsPerPage = 5;


  const [leads, setLeads] =
    useState([]);
const [editingLead, setEditingLead] = useState(null);
  const fetchLeads = async () => {
    try {
      const res =
        await getLeads();

      setLeads(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

 const handleSubmitLead = async (leadData) => {
  try {
    if (editingLead) {
      await updateLead(editingLead._id, leadData);
      setEditingLead(null);
    } else {
      await createLead(leadData);
    }

    fetchLeads();
  } catch (error) {
    console.log(error);
  }
};
  const handleDelete =
  async (id) => {
    try {
      await deleteLead(id);

      fetchLeads();
    } catch (error) {
      console.log(error);
    }
  };

  const handleStatusChange =
  async (
    id,
    status
  ) => {
    try {
      await updateLead(id, {
        status,
      });

      fetchLeads();
    } catch (error) {
      console.log(error);
    }
  };

const handleSearch =
  async (
    keyword
  ) => {
    try {
      if (
        !keyword.trim()
      ) {
        fetchLeads();
        return;
      }

      const res =
        await searchLeads(
          keyword
        );

      setLeads(res.data);
    } catch (error) {
      console.log(error);
    }
  };


const handleEdit = (lead) => {
  setEditingLead(lead);
};

const filteredLeads =
  statusFilter === "All"
    ? leads
    : leads.filter(
        (lead) =>
          lead.status === statusFilter
      );
const sortedLeads = [...filteredLeads];

if (sortBy === "name") {
  sortedLeads.sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

if (sortBy === "latest") {
  sortedLeads.sort(
    (a, b) =>
      new Date(b.createdDate) -
      new Date(a.createdDate)
  );
}

const totalLeads = leads.length;

const newLeads = leads.filter(
  (lead) => lead.status === "New"
).length;

const qualifiedLeads = leads.filter(
  (lead) => lead.status === "Qualified"
).length;

const convertedLeads = leads.filter(
  (lead) => lead.status === "Converted"
).length;

const lostLeads = leads.filter(
  (lead) => lead.status === "Lost"
).length;


const lastLeadIndex =
  currentPage * leadsPerPage;

const firstLeadIndex =
  lastLeadIndex - leadsPerPage;

const currentLeads =
  sortedLeads.slice(
    firstLeadIndex,
    lastLeadIndex
  );

const totalPages =
  Math.ceil(
    filteredLeads.length /
      leadsPerPage
  );



console.log(leads);


 return (
  <div className="container">
    <h1>Lead CRM Dashboard</h1>
<SearchBar
  onSearch={
    handleSearch
  }
/>
   <LeadForm
  onSubmit={handleSubmitLead}
  editingLead={editingLead}
/>


<select
  value={statusFilter}
 onChange={(e) => {
  setStatusFilter(e.target.value);
  setCurrentPage(1);
}}
>
  <option value="All">
    All Status
  </option>

  <option value="New">
    New
  </option>

  <option value="Contacted">
    Contacted
  </option>

  <option value="Qualified">
    Qualified
  </option>

  <option value="Converted">
    Converted
  </option>

  <option value="Lost">
    Lost
  </option>
</select>


<div className="stats-container">
  <div className="card">
    <h3>Total</h3>
    <p>{totalLeads}</p>
  </div>

  <div className="card">
    <h3>New</h3>
    <p>{newLeads}</p>
  </div>

  <div className="card">
    <h3>Qualified</h3>
    <p>{qualifiedLeads}</p>
  </div>

  <div className="card">
    <h3>Converted</h3>
    <p>{convertedLeads}</p>
  </div>

  <div className="card">
    <h3>Lost</h3>
    <p>{lostLeads}</p>
  </div>
</div>   

<select
  value={sortBy}
  onChange={(e) =>
    setSortBy(e.target.value)
  }
>
  <option value="latest">
    Latest First
  </option>

  <option value="name">
    Name A-Z
  </option>
</select>
    <LeadTable
  leads={currentLeads}
  onDelete={handleDelete}
  onEdit={handleEdit}
  onStatusChange={handleStatusChange}
/>

<div className="pagination">
  <button
    disabled={
      currentPage === 1
    }
    onClick={() =>
      setCurrentPage(
        currentPage - 1
      )
    }
  >
    Previous
  </button>

  <span>
    Page {currentPage}
    of {totalPages}
  </span>

  <button
    disabled={
      currentPage ===
      totalPages
    }
    onClick={() =>
      setCurrentPage(
        currentPage + 1
      )
    }
  >
    Next
  </button>
</div>
  </div>
);
};

export default Dashboard;