import { Card, Space, Table } from "antd";
import { useState } from "react";
import useCountry from "../../../hooks/useCountry";
import CreateCountryModal from "./CreateCountryModal";
import UpdateCountryModal from "./UpdateCountryModal";

const Country = () => {
  const [filters, setFilters] = useState({});
  const { country, pagination, loading, refetch } = useCountry(filters);

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (name) => (
        <span className="text-sm font-medium text-[#416577]">{name}</span>
      ),
    },
    {
      title: "Slug",
      dataIndex: "slug",
      key: "slug",
      render: (slug) => (
        <span className="text-sm text-[#416577]/60">{slug}</span>
      ),
    },
    {
      title: "Listing Count",
      dataIndex: "listingCount",
      key: "listingCount",
      render: (listingCount) => (
        <span className="text-sm text-[#416577]/60">{listingCount || 0}</span>
      ),
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (createdAt) => (
        <span className="text-sm text-[#416577]/60">
          {new Date(createdAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <span
          className={`text-sm  capitalize ${
            status === "active" ? "text-green-500" : "text-red-500"
          }`}
        >
          {status}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <UpdateCountryModal country={record} onUpdated={refetch} />
        </Space>
      ),
    },
  ];

  return (
    <div className="p-3 space-y-3">
      {/* Header */}
      <Card className="shadow-sm">
        <div className="px-3 py-3">
          <h3 className="text-base font-medium text-[#416577]">
            Country Management
          </h3>
        </div>
      </Card>

      {/* Create Country */}
      <Card className="shadow-sm">
        <CreateCountryModal refetch={refetch} />
      </Card>

      {/* Table */}
      <Card className="shadow-sm">
        <Table
          columns={columns}
          dataSource={country}
          rowKey="id"
          pagination={{
            current: pagination?.page,
            pageSize: pagination?.limit,
            total: pagination?.total,
            onChange: (page, pageSize) =>
              setFilters((prev) => ({ ...prev, page, limit: pageSize })),
          }}
          loading={loading}
          size="small"
          bordered
          className="border-[#416577]/20"
          scroll={{ x: "max-content" }}
        />
      </Card>
    </div>
  );
};

export default Country;
