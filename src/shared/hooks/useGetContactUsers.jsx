import { useEffect, useState } from "react";
import { message } from "antd";
import apiRequest from "../../lib/apiRequest";

function useGetContactUsers() {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await apiRequest.get("/admin/contact-user");
        const contactData = response?.data?.data || [];

        const transformed = contactData.map((user) => ({
          id: user.id || user._id || Math.random(), // fallback if no ID
          name: user.name || "",
          email: user.email || "",
          subject: user.subject || "",
          message: user.message || "",
          createdAt: user.createdAt || "",
        }));

        setContacts(transformed);
        setError(null);
      } catch (err) {
        console.error("Error fetching contact users:", err);
        setError(err);
        message.error("Failed to load contact users");
      } finally {
        setIsLoading(false);
      }
    };

    fetchContacts();
  }, []);

  return { contacts, isLoading, error };
}

export default useGetContactUsers;
