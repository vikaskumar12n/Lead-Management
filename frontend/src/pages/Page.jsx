import { useEffect, useState } from "react";
import { getLeads } from "../services/api";
import Form from "../components/Form";
import LeadList from "../components/Table";
import React from "react";
const LeadsPage = () => {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await getLeads();
      setLeads(data.data);
    })();
  }, []);

  const handleLeadAdded = (newLead) => {
    setLeads([newLead, ...leads]);
  };

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Lead Management</h1>
      <Form onLeadAdded={handleLeadAdded} />
      <LeadList leads={leads} />
    </div>
  );
};

export default LeadsPage;
