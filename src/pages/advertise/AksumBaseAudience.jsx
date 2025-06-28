import React from "react";
import { Typography } from "antd";

const { Title, Paragraph } = Typography;

const AksumBaseAudience = () => {
  return (
    <div
      id="group-aksumbase-audience"
      className="py-10  mx-2 bg-[#e3e1dcda] rounded-xl"
    >
      {/* Section heading */}
      <div className="text-center mb-10">
        <Title level={3} className="!text-gray-800">
          AksumBase Audience
        </Title>
      </div>

      {/* Grid layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {/* Block #1 */}
        <div className="flex flex-col items-center text-center">
          <img
            src="https://blog-media.dev.zg-core.com/bedrock/app/uploads/sites/11/2023/01/42-1ae07b-392e2d.png"
            width={176}
            height={176}
            alt="AksumBase Audience image 1"
            loading="lazy"
            decoding="async"
            className="mb-4"
          />
          <Title level={4} className="!text-gray-700">
            Engaged Users
          </Title>
          <Paragraph className="text-gray-600">
            AksumBase connects with a diverse audience interested in exploring
            valuable information and resources for their personal and
            professional needs.
          </Paragraph>
        </div>

        {/* Block #2 */}
        <div className="flex flex-col items-center text-center">
          <img
            src="https://blog-media.dev.zg-core.com/bedrock/app/uploads/sites/11/2023/01/160M-db1f4a-2e10e9.png"
            width={176}
            height={176}
            alt="AksumBase Audience image 2"
            loading="lazy"
            decoding="async"
            className="mb-4"
          />
          <Title level={4} className="!text-gray-700">
            Broad Reach
          </Title>
          <Paragraph className="text-gray-600">
            The AksumBase platform is designed to reach individuals and
            communities seeking knowledge and collaboration in various fields.
          </Paragraph>
        </div>

        {/* Block #3 */}
        <div className="flex flex-col items-center text-center">
          <img
            src="https://blog-media.dev.zg-core.com/bedrock/app/uploads/sites/11/2023/01/32M-de7e86-72e8ff.png"
            width={176}
            height={176}
            alt="AksumBase Audience image 3"
            loading="lazy"
            decoding="async"
            className="mb-4"
          />
          <Title level={4} className="!text-gray-700">
            Community Focus
          </Title>
          <Paragraph className="text-gray-600">
            AksumBase fosters a strong community environment where users can
            share ideas, learn from each other, and build meaningful
            connections.
          </Paragraph>
        </div>
      </div>
    </div>
  );
};

export default AksumBaseAudience;
