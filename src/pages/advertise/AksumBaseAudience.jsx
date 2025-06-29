import React from "react";
import { Typography, Card } from "antd";

const { Title, Paragraph } = Typography;

const AksumBaseAudience = () => {
  return (
    <div
      id="group-aksumbase-audience"
      className="sm:p-8 p-4 max-w-[1400px] mx-auto"
    >
      {/* Section heading */}
      <div className="text-center mb-8">
        <Title level={3} className="text-gray-900 font-bold">
          AksumBase Audience
        </Title>
      </div>

      {/* Grid layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Block #1 */}
        <div className="flex flex-col items-center text-center">
          <Card
            className="w-full h-full bg-gray-50 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200"
            hoverable
          >
            <img
              src="https://blog-media.dev.zg-core.com/bedrock/app/uploads/sites/11/2023/01/42-1ae07b-392e2d.png"
              width={100}
              height={100}
              alt="AksumBase Audience image 1"
              loading="lazy"
              decoding="async"
              className="mb-4 rounded-md object-cover mx-auto"
            />
            <Title level={4} className="text-gray-800 font-medium text-lg mb-2">
              Engaged Users
            </Title>
            <Paragraph className="text-gray-600 text-sm leading-snug">
              AksumBase connects with a diverse audience interested in exploring
              valuable information and resources for their personal and
              professional needs.
            </Paragraph>
          </Card>
        </div>

        {/* Block #2 */}
        <div className="flex flex-col items-center text-center">
          <Card
            className="w-full h-full bg-gray-50 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200"
            hoverable
          >
            <img
              src="https://blog-media.dev.zg-core.com/bedrock/app/uploads/sites/11/2023/01/160M-db1f4a-2e10e9.png"
              width={100}
              height={100}
              alt="AksumBase Audience image 2"
              loading="lazy"
              decoding="async"
              className="mb-4 rounded-md object-cover mx-auto"
            />
            <Title level={4} className="text-gray-800 font-medium text-lg mb-2">
              Broad Reach
            </Title>
            <Paragraph className="text-gray-600 text-sm leading-snug">
              The AksumBase platform is designed to reach individuals and
              communities seeking knowledge and collaboration in various fields.
            </Paragraph>
          </Card>
        </div>

        {/* Block #3 */}
        <div className="flex flex-col items-center text-center">
          <Card
            className="w-full h-full bg-gray-50 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200"
            hoverable
          >
            <img
              src="https://blog-media.dev.zg-core.com/bedrock/app/uploads/sites/11/2023/01/32M-de7e86-72e8ff.png"
              width={100}
              height={100}
              alt="AksumBase Audience image 3"
              loading="lazy"
              decoding="async"
              className="mb-4 rounded-md object-cover mx-auto"
            />
            <Title level={4} className="text-gray-800 font-medium text-lg mb-2">
              Community Focus
            </Title>
            <Paragraph className="text-gray-600 text-sm leading-snug">
              AksumBase fosters a strong community environment where users can
              share ideas, learn from each other, and build meaningful
              connections.
            </Paragraph>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AksumBaseAudience;
