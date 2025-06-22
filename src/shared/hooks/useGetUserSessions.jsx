import { message } from "antd";
import { useEffect, useState } from "react";
import apiRequest from "../../lib/apiRequest";
import dayjs from "dayjs";

function useGetUserSessions() {
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const response = await apiRequest.get("/user/users-session");
        console.log(response, "session response");

        const transformed = response?.data?.data?.map((session) => ({
          id: session.id,
          deviceInfo: session.deviceInfo || "Unknown",
          ip: session.deviceInfo?.split("IP: ")[1] || "N/A",
          createdAt: dayjs(session.createdAt).format("YYYY-MM-DD HH:mm"),
          expiresAt: dayjs(session.expiresAt).format("YYYY-MM-DD HH:mm"),
          isActive: session.isActive,
          lastUsedAt: session.lastUsedAt
            ? dayjs(session.lastUsedAt).format("YYYY-MM-DD HH:mm")
            : "Never Used",
          userEmail: session.user?.email || "N/A",
          userName: session.user?.username || "N/A",
          userRole: session.user?.role || "N/A",
        }));

        setSessions(transformed);
      } catch (error) {
        console.error(error);
        message.error("Failed to load user sessions");
      } finally {
        setIsLoading(false);
      }
    };

    fetchSessions();
  }, []);

  return { sessions, isLoading };
}

export default useGetUserSessions;
