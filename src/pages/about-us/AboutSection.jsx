import { Row, Col, Typography, Button, Space } from "antd";
import { CiFacebook } from "react-icons/ci";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiYoutube } from "react-icons/fi";
import useSocialNetwork from "../../shared/hooks/useSocialNetwork";

const { Title, Paragraph, Text } = Typography;

function AboutSection() {
  const { socialLinks } = useSocialNetwork();

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <Title level={2} className="text-gray-800 mb-4">
          Who We Are
        </Title>
        <Paragraph className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
          At <Text strong>AksumBase</Text>, we empower property owners,
          investors, and home seekers with advanced tools to manage, buy, and
          sell real estate with confidence. Our team blends market expertise
          with innovative technology to help you navigate your real estate
          journey smoothly — whether you’re listing a single property or
          managing a large portfolio.
        </Paragraph>
      </div>

      <Row
        gutter={[24, 24]}
        justify="center"
        className="max-w-6xl !mx-auto mt-12"
      >
        <Col xs={24} md={8}>
          <div className="p-6 rounded-lg shadow-sm bg-white h-full">
            <Title level={4} className="text-gray-800 mb-2">
              Our Mission
            </Title>
            <Paragraph className="text-gray-600 text-sm">
              To simplify real estate transactions and empower clients with
              transparent, efficient, and modern solutions for property
              management, buying, and selling.
            </Paragraph>
          </div>
        </Col>
        <Col xs={24} md={8}>
          <div className="p-6 rounded-lg shadow-sm bg-white h-full">
            <Title level={4} className="text-gray-800 mb-2">
              Our Vision
            </Title>
            <Paragraph className="text-gray-600 text-sm">
              To become the most trusted real estate platform by delivering
              innovative technology, personalized services, and data-driven
              insights to all our clients.
            </Paragraph>
          </div>
        </Col>
        <Col xs={24} md={8}>
          <div className="p-6 rounded-lg shadow-sm bg-white h-full">
            <Title level={4} className="text-gray-800 mb-2">
              Why Choose Us
            </Title>
            <Paragraph className="text-gray-600 text-sm">
              We blend cutting-edge digital tools with human expertise, ensuring
              you get personalized support, accurate valuations, and a seamless
              property experience from start to finish.
            </Paragraph>
          </div>
        </Col>
      </Row>

      <div className="text-center mt-12">
        <Title level={4} className="text-gray-800">
          Follow Us
        </Title>
        <Space size="large" className="mt-4">
          <Button
            type="text"
            shape="circle"
            size="large"
            icon={<CiFacebook size={22} />}
            href={socialLinks?.facebookLink}
            target="_blank"
            className="hover:!text-[#c99133] text-[#c99133] border border-[#5f461a]"
          />
          <Button
            type="text"
            shape="circle"
            size="large"
            icon={<FiYoutube size={18} />}
            href={socialLinks?.youtubeLink}
            target="_blank"
            className="hover:!text-[#c99133] text-[#c99133] border border-[#5f461a]"
          />
          <Button
            type="text"
            shape="circle"
            size="large"
            icon={<FaInstagram size={18} />}
            href={socialLinks?.instagramLink}
            target="_blank"
            className="hover:!text-[#c99133] text-[#c99133] border border-[#5f461a]"
          />
          <Button
            type="text"
            shape="circle"
            size="large"
            icon={<FaXTwitter size={18} />}
            href={socialLinks?.twitterLink}
            target="_blank"
            className="hover:!text-[#c99133] text-[#c99133] border border-[#5f461a]"
          />
          <Button
            type="text"
            shape="circle"
            size="large"
            icon={<FaWhatsapp size={18} />}
            href={`https://wa.me/${socialLinks?.whatsappNumber}`}
            target="_blank"
            className="hover:!text-[#c99133] text-[#c99133] border border-[#5f461a]"
          />
        </Space>
      </div>
    </div>
  );
}

export default AboutSection;
