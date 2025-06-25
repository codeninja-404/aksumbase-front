// import { message } from "antd";
// import { useEffect, useState } from "react";
// import apiRequest from "../../lib/apiRequest";
// import dayjs from "dayjs";

// function useGetUserSessions(limit = 5, page = 0) {
//   const [sessions, setSessions] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [pagination, setPagination] = useState({
//     total: 0,
//     limit,
//     page,
//   });

//   useEffect(() => {
//     const fetchSessions = async () => {
//       setIsLoading(true);
//       try {
//         const response = await apiRequest.get("/user/users-session", {
//           params: { limit, page },
//         });

//         console.log(response, response.data.pagination, "session response");

//         const transformed = response?.data?.data?.map((session) => ({
//           id: session.id,
//           deviceInfo: session.deviceInfo || "Unknown",
//           ip: session.deviceInfo?.split("IP: ")[1] || "N/A",
//           createdAt: dayjs(session.createdAt).format("YYYY-MM-DD HH:mm"),
//           expiresAt: dayjs(session.expiresAt).format("YYYY-MM-DD HH:mm"),
//           isActive: session.isActive,
//           lastUsedAt: session.lastUsedAt
//             ? dayjs(session.lastUsedAt).format("YYYY-MM-DD HH:mm")
//             : "Never Used",
//           userEmail: session.user?.email || "N/A",
//           userName: session.user?.username || "N/A",
//           userRole: session.user?.role || "N/A",
//         }));

//         setSessions(transformed);
//         setPagination({
//           total: response.data.pagination?.total || 0,
//           limit: response.data.pagination?.limit || limit,
//           page: response.data.pagination?.skip || 1,
//         });
//       } catch (error) {
//         console.error(error);
//         message.error("Failed to load user sessions");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchSessions();
//   }, [limit, page]);

//   return { sessions, isLoading, pagination };
// }

// export default useGetUserSessions;

import { message } from "antd";
import dayjs from "dayjs";
import { useCallback, useEffect, useState } from "react";
import apiRequest from "../../lib/apiRequest";

function useGetUserSessions(limit = 5, page = 0) {
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({
    total: 0,
    limit,
    page,
  });

  const fetchSessions = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await apiRequest.get("/user/users-session", {
        params: { limit, page },
      });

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
        isCurrentUserSession: session.isCurrentUserSession || false,
      }));

      setSessions(transformed);
      setPagination({
        total: response.data.pagination?.total || 0,
        limit: response.data.pagination?.limit || limit,
        page: response.data.pagination?.skip || 1,
      });
    } catch (error) {
      console.error(error);
      message.error("Failed to load user sessions");
    } finally {
      setIsLoading(false);
    }
  }, [limit, page]);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  return { sessions, isLoading, pagination, refetch: fetchSessions };
}

export default useGetUserSessions;
