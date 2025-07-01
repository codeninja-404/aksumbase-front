import {
  Button,
  Card,
  Col,
  Form,
  Input,
  Row,
  Select,
  Statistic,
  Typography,
} from "antd";
import { useState } from "react";

const { Title } = Typography;
const { Option } = Select;

const MortgageCalculator = () => {
  const [form] = Form.useForm();

  const [loanAmount, setLoanAmount] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [loanTerm, setLoanTerm] = useState("30");

  const calculateMonthlyPayment = () => {
    const principal =
      parseFloat(loanAmount || "0") - parseFloat(downPayment || "0");
    const interest = parseFloat(interestRate || "0") / 100 / 12;
    const totalPayments = parseInt(loanTerm || "0") * 12;

    if (!principal || !interest || !totalPayments) return "0.00";

    const monthly =
      (principal * interest * Math.pow(1 + interest, totalPayments)) /
      (Math.pow(1 + interest, totalPayments) - 1);

    return monthly ? monthly.toFixed(2) : "0.00";
  };

  const handleCalculatorSubmit = (values) => {
    console.log("Submitted:", values);
  };

  return (
    <Row justify="center">
      <Col xs={24} md={16}>
        <Card style={{ padding: 16 }}>
          <Title level={4} style={{ color: "#1890FF" }}>
            Mortgage Calculator
          </Title>
          <Row gutter={[8, 8]}>
            {/* Input Form */}
            <Col xs={24} md={12}>
              <Form
                form={form}
                layout="vertical"
                onFinish={handleCalculatorSubmit}
                style={{ marginBottom: 0 }}
              >
                <Form.Item
                  name="loanAmount"
                  label="Home Price"
                  rules={[{ required: true, message: "Enter home price" }]}
                  style={{ marginBottom: 8 }}
                >
                  <Input
                    prefix="$"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                    placeholder="Enter home price"
                    size="middle"
                  />
                </Form.Item>

                <Form.Item
                  name="downPayment"
                  label="Down Payment"
                  rules={[{ required: true, message: "Enter down payment" }]}
                  style={{ marginBottom: 8 }}
                >
                  <Input
                    prefix="$"
                    value={downPayment}
                    onChange={(e) => setDownPayment(e.target.value)}
                    placeholder="Enter down payment"
                    size="middle"
                  />
                </Form.Item>

                <Form.Item
                  name="interestRate"
                  label="Interest Rate"
                  rules={[{ required: true, message: "Enter interest rate" }]}
                  style={{ marginBottom: 8 }}
                >
                  <Input
                    suffix="%"
                    value={interestRate}
                    onChange={(e) => setInterestRate(e.target.value)}
                    placeholder="Enter interest rate"
                    size="middle"
                  />
                </Form.Item>

                <Form.Item
                  name="loanTerm"
                  label="Loan Term"
                  rules={[{ required: true, message: "Select loan term" }]}
                  style={{ marginBottom: 8 }}
                >
                  <Select
                    value={loanTerm}
                    onChange={(value) => setLoanTerm(value)}
                    size="middle"
                  >
                    <Option value="30">30 years</Option>
                    <Option value="20">20 years</Option>
                    <Option value="15">15 years</Option>
                    <Option value="10">10 years</Option>
                  </Select>
                </Form.Item>
              </Form>
            </Col>

            {/* Output Panel */}
            <Col xs={24} md={12}>
              <Card style={{ padding: 16 }}>
                <Title level={5} style={{ color: "#1890FF" }}>
                  Monthly Payment
                </Title>
                <Statistic
                  value={`$${calculateMonthlyPayment()}`}
                  valueStyle={{ color: "#1890FF", fontSize: 24 }}
                />
                <Button
                  type="primary"
                  size="middle"
                  block
                  style={{
                    marginTop: 16,
                    backgroundColor: "#1890FF",
                    borderColor: "#1890FF",
                  }}
                >
                  Get Pre-Qualified
                </Button>
              </Card>
            </Col>
          </Row>
        </Card>
      </Col>
    </Row>
  );
};

export default MortgageCalculator;
