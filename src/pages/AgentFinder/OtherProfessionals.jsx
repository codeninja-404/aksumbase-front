import { MailOutlined } from "@ant-design/icons";
import { Button, Empty, Rate, Tag, Typography } from "antd";
import { Link } from "react-router-dom";
import useGetAgents from "../../shared/hooks/useGetAgents";

const { Title, Text } = Typography;

const OtherProfessionals = () => {
  const { agentsByRole: professionals, isLoading } = useGetAgents({
    role: "other_professionals",
  });

  return (
    <>
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {[...Array(6)].map((_, index) => (
            <div
              key={index}
              className="flex flex-col lg:flex-row lg:items-center rounded-md p-5 bg-white shadow-sm border border-gray-100 animate-pulse"
            >
              {/* Image skeleton */}
              <div className="flex justify-start w-full md:w-auto mb-5 lg:mb-0 md:mr-5">
                <div className="w-[120px] h-[120px] min-w-[120px] min-h-[120px] rounded-full bg-gray-300"></div>
              </div>

              {/* Content skeleton */}
              <div className="flex flex-col justify-between flex-grow w-full lg:ml-5">
                <div>
                  <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/3 mb-2"></div>

                  {/* Rating bar placeholders */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-3 w-16 bg-gray-200 rounded"></div>
                    <div className="h-3 w-8 bg-gray-200 rounded"></div>
                  </div>

                  {/* Recent activity */}
                  <div className="h-3 bg-gray-200 rounded w-full mb-3"></div>

                  {/* Specialties */}
                  <div className="mb-3">
                    <div className="h-3 w-20 bg-gray-300 rounded mb-1"></div>
                    <div className="flex flex-wrap gap-1">
                      {[...Array(3)].map((__, i) => (
                        <div
                          key={i}
                          className="h-4 w-10 bg-gray-200 rounded-full"
                        ></div>
                      ))}
                    </div>
                  </div>

                  {/* Language & City */}
                  <div className="h-3 bg-gray-200 rounded w-2/3 mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/3 mb-1"></div>
                </div>

                {/* Button placeholder */}
                <div className="mt-4 self-end">
                  <div className="h-8 w-24 bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {professionals.length === 0 ? (
            <Empty description="No Data found" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {professionals?.map((agent) => (
                <Link key={agent.id} to={`/find-agent/${agent.id}`}>
                  <div className="flex flex-col lg:flex-row lg:items-center rounded-md p-5 bg-white shadow-sm border border-gray-100 hover:bg-gray-100 transition duration-200">
                    {/* Image section */}
                    <div className="flex justify-start w-full md:w-auto mb-5 lg:mb-0 md:mr-5">
                      <img
                        alt={agent.name}
                        src={agent.image || "/User-Profile-PNG-Free-Image.png"}
                        className="w-[120px] h-[120px] min-w-[120px] min-h-[120px] object-cover rounded-full"
                      />
                    </div>

                    {/* Content section */}
                    <div className="flex flex-col justify-between flex-grow w-full lg:ml-5">
                      <div>
                        <h3 className="text-lg font-semibold mb-1">
                          {agent.name}
                        </h3>
                        <p className="text-sm text-gray-500 mb-1">
                          {agent.brokerage || "N/A"}
                        </p>
                        <div className="flex items-center text-sm mb-1">
                          <Rate
                            disabled
                            defaultValue={agent.rating}
                            allowHalf
                            style={{ fontSize: 14 }}
                          />
                          <span className="ml-2 text-gray-500">
                            ({agent.reviews || 0} review
                            {agent.reviews === 1 ? "" : "s"})
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 mb-2">
                          {agent.recentActivity || "No recent activity"}
                        </p>

                        <div className="mb-2">
                          <p className="text-xs font-semibold">Specialties:</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {agent.specialties?.length ? (
                              agent.specialties.map((specialty) => (
                                <Tag
                                  color="blue"
                                  key={specialty}
                                  style={{ fontSize: 10 }}
                                >
                                  {specialty}
                                </Tag>
                              ))
                            ) : (
                              <span className="text-xs text-gray-500">
                                None
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-xs mt-1">
                          <strong>Languages:</strong>{" "}
                          {agent.languages?.length
                            ? agent.languages.join(", ")
                            : "None"}
                        </p>
                        <p className="text-xs mt-1">
                          <strong>City:</strong> {agent.city}
                        </p>
                      </div>

                      {/* Contact Button */}
                      <div className="mt-4 self-end">
                        <Button
                          type="primary"
                          onClick={(e) => e.stopPropagation()}
                          href={`mailto:${agent.contactInfo.email}`}
                          target="_blank"
                          key="contact"
                          className="!text-white"
                        >
                          <span className="flex items-center gap-1">
                            <MailOutlined />
                            Contact
                          </span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            // <Row gutter={[12, 12]}>
            //   {professionals.map((agent) => (
            //     <Col xs={24} md={12} lg={8} key={agent.id}>
            //       <Link to={`/find-agent/${agent.id}`}>
            //         <Card
            //           hoverable
            //           cover={
            //             <img
            //               alt={agent.name}
            //               src={agent.image}
            //               style={{ height: 120, objectFit: "cover" }}
            //             />
            //           }
            //           actions={[
            //             <Button
            //               type="primary"
            //               href={`mailto:${agent.contactInfo.email}`}
            //               target="_blank"
            //               key="contact"
            //               className="!w-[45%] !text-white"
            //             >
            //               <span className="flex items-center justify-center gap-1 pt-1">
            //                 <MailOutlined />
            //                 Contact
            //               </span>
            //             </Button>,
            //           ]}
            //           bodyStyle={{ padding: 12 }}
            //         >
            //           <Card.Meta
            //             title={
            //               <Title level={5} style={{ marginBottom: 4 }}>
            //                 {agent.name}
            //               </Title>
            //             }
            //             description={
            //               <>
            //                 <Text type="secondary">
            //                   {agent.brokerage || "N/A"}
            //                 </Text>
            //                 <div style={{ marginTop: 4 }}>
            //                   <Rate
            //                     disabled
            //                     defaultValue={agent.rating}
            //                     allowHalf
            //                     style={{ fontSize: 14 }}
            //                   />
            //                   <Text type="secondary">
            //                     {" "}
            //                     (
            //                     {parseInt(agent.reviews) - 2
            //                       ? `${agent.reviews} review`
            //                       : `${agent.reviews} reviews`}{" "}
            //                     )
            //                   </Text>
            //                 </div>
            //                 <Text
            //                   style={{
            //                     display: "block",
            //                     marginTop: 4,
            //                     fontSize: 12,
            //                   }}
            //                 >
            //                   {agent.recentActivity || "No recent activity"}
            //                 </Text>
            //                 <div style={{ marginTop: 4 }}>
            //                   <Text strong style={{ fontSize: 12 }}>
            //                     Specialties:
            //                   </Text>
            //                   <div
            //                     style={{
            //                       display: "flex",
            //                       flexWrap: "wrap",
            //                       gap: 4,
            //                       marginTop: 2,
            //                     }}
            //                   >
            //                     {agent.specialties.length ? (
            //                       agent.specialties.map((specialty) => (
            //                         <Tag
            //                           color="blue"
            //                           key={specialty}
            //                           style={{ fontSize: 10 }}
            //                         >
            //                           {specialty}
            //                         </Tag>
            //                       ))
            //                     ) : (
            //                       <Text style={{ fontSize: 10 }}>None</Text>
            //                     )}
            //                   </div>
            //                 </div>
            //                 <Text
            //                   style={{
            //                     display: "block",
            //                     marginTop: 4,
            //                     fontSize: 12,
            //                   }}
            //                 >
            //                   <strong>Languages:</strong>{" "}
            //                   {agent.languages.length
            //                     ? agent.languages.join(", ")
            //                     : "None"}
            //                 </Text>
            //                 <Text
            //                   style={{
            //                     display: "block",
            //                     marginTop: 2,
            //                     fontSize: 12,
            //                   }}
            //                 >
            //                   <strong>City:</strong> {agent.city}
            //                 </Text>
            //               </>
            //             }
            //           />
            //         </Card>
            //       </Link>
            //     </Col>
            //   ))}
            // </Row>
          )}
        </div>
      )}
    </>
  );
};

export default OtherProfessionals;
