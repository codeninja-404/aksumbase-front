// import React, { useState, useEffect } from 'react';
// import { Tabs, Button, message, Form, Input, InputNumber, Select, Upload, Modal, Table, Space, Card, Spin, Alert, Pagination } from 'antd';
// import { apiRequest } from '../../../lib/apiRequest';
// import { Home, Code, TrendingUp, Calculator, Upload as UploadIcon, Pencil, Trash } from 'lucide-react';

// const { TabPane } = Tabs;
// const { Option } = Select;
// const { confirm } = Modal;

// const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

// const CMSmenu = () => {
//   const [activeTab, setActiveTab] = useState('1');
//   const [heroBanner, setHeroBanner] = useState(null);
//   const [developmentPlatform, setDevelopmentPlatform] = useState(null);
//   const [marketTrends, setMarketTrends] = useState([]);
//   const [mortgageTools, setMortgageTools] = useState([]);
//   const [loading, setLoading] = useState({
//     hero: false,
//     development: false,
//     trends: false,
//     mortgage: false,
//   });
//   const [error, setError] = useState({
//     hero: null,
//     development: null,
//     trends: null,
//     mortgage: null,
//   });
//   const [modalVisible, setModalVisible] = useState({
//     hero: false,
//     development: false,
//     trends: false,
//     mortgage: false,
//     trendsUpdate: false,
//     mortgageUpdate: false,
//   });
//   const [currentItem, setCurrentItem] = useState({});
//   const [form] = Form.useForm();
//   const [pagination, setPagination] = useState({
//     trends: { total: 0, page: 1, limit: PAGE_SIZE_OPTIONS[0] },
//     mortgage: { total: 0, page: 1, limit: PAGE_SIZE_OPTIONS[0] },
//   });

//   // Fetch Hero Banner
//   const fetchHeroBanner = async () => {
//     setLoading((prev) => ({ ...prev, hero: true }));
//     setError((prev) => ({ ...prev, hero: null }));
//     try {
//       const response = await apiRequest.get('/hero-banner');
//       if (response.data.success) {
//         setHeroBanner(response.data.data[0] || null);
//         message.success('Hero Banner data loaded successfully');
//       } else {
//         setError((prev) => ({ ...prev, hero: 'Failed to load Hero Banner data' }));
//       }
//     } catch (error) {
//       setError((prev) => ({ ...prev, hero: 'Error fetching Hero Banner data' }));
//       console.error(error);
//     } finally {
//       setLoading((prev) => ({ ...prev, hero: false }));
//     }
//   };

//   // Fetch Development Platform
//   const fetchDevelopmentPlatform = async () => {
//     setLoading((prev) => ({ ...prev, development: true }));
//     setError((prev) => ({ ...prev, development: null }));
//     try {
//       const response = await apiRequest.get('/development-platform');
//       if (response.data.success) {
//         setDevelopmentPlatform(response.data.data[0] || null);
//         message.success('Development Platform data loaded successfully');
//       } else {
//         setError((prev) => ({ ...prev, development: 'Failed to load Development Platform data' }));
//       }
//     } catch (error) {
//       setError((prev) => ({ ...prev, development: 'Error fetching Development Platform data' }));
//       console.error(error);
//     } finally {
//       setLoading((prev) => ({ ...prev, development: false }));
//     }
//   };

//   // Fetch Market Trends
//   const fetchMarketTrends = async () => {
//     setLoading((prev) => ({ ...prev, trends: true }));
//     setError((prev) => ({ ...prev, trends: null }));
//     try {
//       const query = `/market-trends?page=${pagination.trends.page}&limit=${pagination.trends.limit}`;
//       const response = await apiRequest.get(query);
//       if (response.data.success) {
//         setMarketTrends(response.data.data);
//         setPagination((prev) => ({
//           ...prev,
//           trends: {
//             total: response.data.pagination.total || 0,
//             page: response.data.pagination.page || pagination.trends.page,
//             limit: response.data.pagination.limit || pagination.trends.limit,
//           },
//         }));
//         message.success('Market Trends data loaded successfully');
//       } else {
//         setError((prev) => ({ ...prev, trends: 'Failed to load Market Trends data' }));
//       }
//     } catch (error) {
//       setError((prev) => ({ ...prev, trends: 'Error fetching Market Trends data' }));
//       console.error(error);
//     } finally {
//       setLoading((prev) => ({ ...prev, trends: false }));
//     }
//   };

//   // Fetch Mortgage Tools
//   const fetchMortgageTools = async () => {
//     setLoading((prev) => ({ ...prev, mortgage: true }));
//     setError((prev) => ({ ...prev, mortgage: null }));
//     try {
//       const query = `/mortage-tools?page=${pagination.mortgage.page}&limit=${pagination.mortgage.limit}`;
//       const response = await apiRequest.get(query);
//       if (response.data.success) {
//         setMortgageTools(response.data.data);
//         setPagination((prev) => ({
//           ...prev,
//           mortgage: {
//             total: response.data.pagination.total || 0,
//             page: response.data.pagination.page || pagination.mortgage.page,
//             limit: response.data.pagination.limit || pagination.mortgage.limit,
//           },
//         }));
//         message.success('Mortgage Tools data loaded successfully');
//       } else {
//         setError((prev) => ({ ...prev, mortgage: 'Failed to load Mortgage Tools data' }));
//       }
//     } catch (error) {
//       setError((prev) => ({ ...prev, mortgage: 'Error fetching Mortgage Tools data' }));
//       console.error(error);
//     } finally {
//       setLoading((prev) => ({ ...prev, mortgage: false }));
//     }
//   };

//   // Delete Market Trend
//   const deleteMarketTrend = (id) => {
//     confirm({
//       title: 'Are you sure you want to delete this Market Trend?',
//       content: 'This action cannot be undone.',
//       okText: 'Delete',
//       okType: 'danger',
//       cancelText: 'Cancel',
//       onOk: async () => {
//         try {
//           const response = await apiRequest.delete(`/market-trends/${id}`);
//           if (response.data.success) {
//             message.success('Market Trend deleted successfully');
//             fetchMarketTrends();
//           } else {
//             message.error('Failed to delete Market Trend');
//           }
//         } catch (error) {
//           message.error('Error deleting Market Trend');
//           console.error(error);
//         }
//       },
//     });
//   };

//   // Delete Mortgage Tool
//   const deleteMortgageTool = (id) => {
//     confirm({
//       title: 'Are you sure you want to delete this Mortgage Tool?',
//       content: 'This action cannot be undone.',
//       okText: 'Delete',
//       okType: 'danger',
//       cancelText: 'Cancel',
//       onOk: async () => {
//         try {
//           const response = await apiRequest.delete(`/mortage-tools/${id}`);
//           if (response.data.success) {
//             message.success('Mortgage Tool deleted successfully');
//             fetchMortgageTools();
//           } else {
//             message.error('Failed to delete Mortgage Tool');
//           }
//         } catch (error) {
//           message.error('Error deleting Mortgage Tool');
//           console.error(error);
//         }
//       },
//     });
//   };

//   // Load Hero Banner on initial mount
//   useEffect(() => {
//     fetchHeroBanner();
//   }, []);

//   // Handle Tab Change
//   const handleTabChange = (key) => {
//     setActiveTab(key);
//     if (key === '2') {
//       fetchDevelopmentPlatform();
//     } else if (key === '3') {
//       fetchMarketTrends();
//     } else if (key === '4') {
//       fetchMortgageTools();
//     }
//   };

//   // Open Modal for Edit/Create
//   const openModal = (section, item = {}, isUpdate = false) => {
//     setCurrentItem({ ...item, section, isUpdate });
//     form.setFieldsValue(item);
//     setModalVisible((prev) => ({
//       ...prev,
//       [section + (isUpdate ? 'Update' : '')]: true,
//     }));
//   };

//   // Close Modal
//   const closeModal = (section, isUpdate = false) => {
//     setModalVisible((prev) => ({
//       ...prev,
//       [section + (isUpdate ? 'Update' : '')]: false,
//     }));
//     setCurrentItem({});
//     form.resetFields();
//   };

//   // Handle Form Submission
//   const handleSubmit = async (values) => {
//     const { section, id, isUpdate } = currentItem;
//     const formData = new FormData();
//     Object.keys(values).forEach((key) => {
//       if (key === 'image' && values[key]?.file) {
//         formData.append(key, values[key].file);
//       } else if (values[key] !== undefined) {
//         formData.append(key, values[key]);
//       }
//     });
//     if (id) formData.append('id', id);

//     try {
//       let response;
//       if (section === 'hero') {
//         // Use PUT for Hero Banner updates
//         response = await apiRequest.put('/hero-banner', formData, {
//           headers: { 'Content-Type': 'multipart/form-data' },
//         });
//         if (response.data.success) {
//           setHeroBanner(response.data.data[0] || null);
//           message.success('Hero Banner updated successfully');
//           fetchHeroBanner();
//         }
//       } else if (section === 'development') {
//         // Use PUT for Development Platform updates
//         response = await apiRequest.put('/development-platform', formData, {
//           headers: { 'Content-Type': 'multipart/form-data' },
//         });
//         if (response.data.success) {
//           setDevelopmentPlatform(response.data.data[0] || null);
//           message.success('Development Platform updated successfully');
//           fetchDevelopmentPlatform();
//         }
//       } else if (section === 'trends') {
//         if (isUpdate) {
//           // Use PUT for Market Trends updates
//           response = await apiRequest.put(`/market-trends/${id}`, formData, {
//             headers: { 'Content-Type': 'multipart/form-data' },
//           });
//           if (response.data.success) {
//             message.success('Market Trend updated successfully');
//             fetchMarketTrends();
//           }
//         } else {
//           // Use POST for Market Trends adds
//           response = await apiRequest.post('/market-trends', formData, {
//             headers: { 'Content-Type': 'multipart/form-data' },
//           });
//           if (response.data.success) {
//             message.success('Market Trend created successfully');
//             fetchMarketTrends();
//           }
//         }
//       } else if (section === 'mortgage') {
//         if (isUpdate) {
//           // Use PUT for Mortgage Tools updates
//           response = await apiRequest.put(`/mortage-tools/${id}`, formData, {
//             headers: { 'Content-Type': 'multipart/form-data' },
//           });
//           if (response.data.success) {
//             message.success('Mortgage Tool updated successfully');
//             fetchMortgageTools();
//           }
//         } else {
//           // Use POST for Mortgage Tools adds
//           response = await apiRequest.post('/mortage-tools', formData, {
//             headers: { 'Content-Type': 'multipart/form-data' },
//           });
//           if (response.data.success) {
//             message.success('Mortgage Tool created successfully');
//             fetchMortgageTools();
//           }
//         }
//       }
//       closeModal(section, isUpdate);
//     } catch (error) {
//       message.error(`Error ${isUpdate ? 'updating' : 'creating'} ${section} item`);
//       console.error(error);
//     }
//   };

//   // Pagination Handlers
//   const handlePageChange = (section, page, pageSize) => {
//     setPagination((prev) => ({
//       ...prev,
//       [section]: { ...prev[section], page, limit: pageSize },
//     }));
//   };

//   // Refetch Market Trends when pagination changes
//   useEffect(() => {
//     if (activeTab === '3') {
//       fetchMarketTrends();
//     }
//   }, [pagination.trends.page, pagination.trends.limit, activeTab]);

//   // Refetch Mortgage Tools when pagination changes
//   useEffect(() => {
//     if (activeTab === '4') {
//       fetchMortgageTools();
//     }
//   }, [pagination.mortgage.page, pagination.mortgage.limit, activeTab]);

//   // Columns for Market Trends Table
//   const trendsColumns = [
//     { title: 'Name', dataIndex: 'name', key: 'name', render: (text) => <span className="text-sm text-[#416577]">{text}</span> },
//     { title: 'Price', dataIndex: 'price', key: 'price', render: (text) => <span className="text-sm text-[#416577]">{text}</span> },
//     { title: 'Day', dataIndex: 'day', key: 'day', render: (text) => <span className="text-sm text-[#416577]">{text}</span> },
//     { title: 'Status', dataIndex: 'status', key: 'status', render: (text) => <span className="text-sm text-[#416577]">{text}</span> },
//     {
//       title: 'Actions',
//       key: 'actions',
//       render: (_, record) => (
//         <Space size="small">
//           <Button
//             type="text"
//             icon={<Pencil size={16} className="text-[#E1C521]" />}
//             onClick={() => openModal('trends', record, true)}
//             className="hover:text-[#E1C521]/80"
//           />
//           <Button
//             type="text"
//             icon={<Trash size={16} className="text-[#FF4D4F]" />}
//             onClick={() => deleteMarketTrend(record.id)}
//             className="hover:text-[#FF4D4F]/80"
//           />
//         </Space>
//       ),
//     },
//   ];

//   // Columns for Mortgage Tools Table
//   const mortgageColumns = [
//     { title: 'Name', dataIndex: 'name', key: 'name', render: (text) => <span className="text-sm text-[#416577]">{text}</span> },
//     { title: 'Description', dataIndex: 'description', key: 'description', render: (text) => <span className="text-sm text-[#416577]">{text}</span> },
//     { title: 'CTA Name', dataIndex: 'ctaName', key: 'ctaName', render: (text) => <span className="text-sm text-[#416577]">{text}</span> },
//     { title: 'CTA Link', dataIndex: 'ctaLink', key: 'ctaLink', render: (text) => <span className="text-sm text-[#416577]">{text}</span> },
//     {
//       title: 'Actions',
//       key: 'actions',
//       render: (_, record) => (
//         <Space size="small">
//           <Button
//             type="text"
//             icon={<Pencil size={16} className="text-[#E1C521]" />}
//             onClick={() => openModal('mortgage', record, true)}
//             className="hover:text-[#E1C521]/80"
//           />
//           <Button
//             type="text"
//             icon={<Trash size={16} className="text-[#FF4D4F]" />}
//             onClick={() => deleteMortgageTool(record.id)}
//             className="hover:text-[#FF4D4F]/80"
//           />
//         </Space>
//       ),
//     },
//   ];

//   // Render Hero Banner Content
//   const renderHeroContent = () => {
//     if (loading.hero) {
//       return (
//         <Card className="flex justify-center items-center h-64">
//            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
//         </Card>
//       );
//     }
//     if (error.hero) {
//       return <Alert message={error.hero} type="error" showIcon className="m-4" />;
//     }
//     if (!heroBanner) {
//       return <p className="text-sm text-[#416577]/60">No data available</p>;
//     }
//     return (
//       <Card
//         bordered={false}
//         className="shadow-sm hover:shadow-md transition-shadow duration-300"
//         style={{ backgroundColor: '#F9FAFB', borderRadius: 8 }}
//       >
//         <div className="flex flex-col sm:flex-row gap-4">
//           <img
//             src={heroBanner.image}
//             alt="Hero Banner"
//             style={{ width: 200, height: 150, objectFit: 'cover', borderRadius: 8 }}
//           />
//           <div className="flex-1">
//             <h3 className="text-lg font-semibold text-[#416577] mb-2">{heroBanner.title}</h3>
//             <p className="text-sm text-[#416577]/60 mb-4">{heroBanner.description}</p>
//             <Button
//               type="text"
//               icon={<Pencil size={16} />}
//               onClick={() => openModal('hero', heroBanner)}
//               style={{ backgroundColor: '#4C924D', borderColor: '#4C924D', color: '#fff' }}
//             >
//               Edit
//             </Button>
//           </div>
//         </div>
//       </Card>
//     );
//   };

//   // Render Development Platform Content
//   const renderDevelopmentContent = () => {
//     if (loading.development) {
//       return (
//          <Card className="flex justify-center items-center h-64">
//            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
//         </Card>
//       );
//     }
//     if (error.development) {
//       return <Alert message={error.development} type="error" showIcon className="m-4" />;
//     }
//     if (!developmentPlatform) {
//       return <p className="text-sm text-[#416577]/60">No data available</p>;
//     }
//     return (
//       <Card
//         bordered={false}
//         className="shadow-sm hover:shadow-md transition-shadow duration-300"
//         style={{ backgroundColor: '#F9FAFB', borderRadius: 8 }}
//       >
//         <div className="flex flex-col sm:flex-row gap-4">
//           <img
//             src={developmentPlatform.image}
//             alt="Development Platform"
//             style={{ width: 200, height: 150, objectFit: 'cover', borderRadius: 8 }}
//           />
//           <div className="flex-1">
//             <h3 className="text-lg font-semibold text-[#416577] mb-2">{developmentPlatform.title}</h3>
//             <p className="text-sm text-[#416577]/60 mb-2">{developmentPlatform.description}</p>
//             <p className="text-sm text-[#416577]/60 mb-2">
//               iOS Link: <a href={developmentPlatform.iosLink} className="text-[#4C924D]">{developmentPlatform.iosLink}</a>
//             </p>
//             <p className="text-sm text-[#416577]/60 mb-4">
//               Android Link: <a href={developmentPlatform.androidLink} className="text-[#4C924D]">{developmentPlatform.androidLink}</a>
//             </p>
//             <Button
//               type="text"
//               icon={<Pencil size={16} className="" />}
//               onClick={() => openModal('development', developmentPlatform)}
//               style={{ backgroundColor: '#4C924D', borderColor: '#4C924D', color: '#fff' }}
//             >
//               Edit
//             </Button>
//           </div>
//         </div>
//       </Card>
//     );
//   };

//   // Form for Hero Banner
//   const HeroForm = () => (
//     <Form form={form} layout="vertical" onFinish={handleSubmit}>
//       <Form.Item name="title" label="Title" rules={[{ required: true, message: 'Please enter a title' }]}>
//         <Input />
//       </Form.Item>
//       <Form.Item name="description" label="Description" rules={[{ required: true, message: 'Please enter a description' }]}>
//         <Input.TextArea rows={4} />
//       </Form.Item>
//       <Form.Item name="image" label="Image" valuePropName="file">
//         <Upload
//           accept="image/*"
//           beforeUpload={() => false}
//           maxCount={1}
//           listType="picture"
//         >
//           <Button icon={<UploadIcon size={16} className="text-[#416577]" />}>Upload Image</Button>
//         </Upload>
//       </Form.Item>
//       <Form.Item>
//         <Space>
//           <Button onClick={() => closeModal('hero')}>Cancel</Button>
//           <Button type="primary" htmlType="submit" style={{ backgroundColor: '#4C924D', borderColor: '#4C924D' }}>
//             Update
//           </Button>
//         </Space>
//       </Form.Item>
//     </Form>
//   );

//   // Form for Development Platform
//   const DevelopmentForm = () => (
//     <Form form={form} layout="vertical" onFinish={handleSubmit}>
//       <Form.Item name="title" label="Title" rules={[{ required: true, message: 'Please enter a title' }]}>
//         <Input />
//       </Form.Item>
//       <Form.Item name="description" label="Description" rules={[{ required: true, message: 'Please enter a description' }]}>
//         <Input.TextArea rows={4} />
//       </Form.Item>
//       <Form.Item name="iosLink" label="iOS Link" rules={[{ required: true, message: 'Please enter an iOS link' }]}>
//         <Input />
//       </Form.Item>
//       <Form.Item name="androidLink" label="Android Link" rules={[{ required: true, message: 'Please enter an Android link' }]}>
//         <Input />
//       </Form.Item>
//       <Form.Item name="image" label="Image" valuePropName="file">
//         <Upload
//           accept="image/*"
//           beforeUpload={() => false}
//           maxCount={1}
//           listType="picture"
//         >
//           <Button icon={<UploadIcon size={16} className="text-[#416577]" />}>Upload Image</Button>
//         </Upload>
//       </Form.Item>
//       <Form.Item>
//         <Space>
//           <Button onClick={() => closeModal('development')}>Cancel</Button>
//           <Button type="primary" htmlType="submit" style={{ backgroundColor: '#4C924D', borderColor: '#4C924D' }}>
//             Update
//           </Button>
//         </Space>
//       </Form.Item>
//     </Form>
//   );

//   // Form for Market Trends (Create)
//   const TrendsCreateForm = () => (
//     <Form form={form} layout="vertical" onFinish={handleSubmit}>
//       <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Please enter a name' }]}>
//         <Input />
//       </Form.Item>
//       <Form.Item name="price" label="Price" rules={[{ required: true, message: 'Please enter a price' }]}>
//         <InputNumber min={0} style={{ width: '100%' }} />
//       </Form.Item>
//       <Form.Item name="day" label="Day" rules={[{ required: true, message: 'Please enter a day' }]}>
//         <InputNumber min={0} style={{ width: '100%' }} />
//       </Form.Item>
//       <Form.Item name="status" label="Status" rules={[{ required: true, message: 'Please select a status' }]}>
//         <Select>
//           <Option value="Balanced">Balanced</Option>
//           <Option value="Seller's Market">Seller's Market</Option>
//           <Option value="Buyer's Market">Buyer's Market</Option>
//         </Select>
//       </Form.Item>
//       <Form.Item>
//         <Space>
//           <Button onClick={() => closeModal('trends')}>Cancel</Button>
//           <Button type="primary" htmlType="submit" style={{ backgroundColor: '#4C924D', borderColor: '#4C924D' }}>
//             Create
//           </Button>
//         </Space>
//       </Form.Item>
//     </Form>
//   );

//   // Form for Market Trends (Update)
//   const TrendsUpdateForm = () => (
//     <Form form={form} layout="vertical" onFinish={handleSubmit}>
//       <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Please enter a name' }]}>
//         <Input />
//       </Form.Item>
//       <Form.Item name="price" label="Price" rules={[{ required: true, message: 'Please enter a price' }]}>
//         <InputNumber min={0} style={{ width: '100%' }} />
//       </Form.Item>
//       <Form.Item name="day" label="Day" rules={[{ required: true, message: 'Please enter a day' }]}>
//         <InputNumber min={0} style={{ width: '100%' }} />
//       </Form.Item>
//       <Form.Item name="status" label="Status" rules={[{ required: true, message: 'Please select a status' }]}>
//         <Select>
//           <Option value="Balanced">Balanced</Option>
//           <Option value="Seller's Market">Seller's Market</Option>
//           <Option value="Buyer's Market">Buyer's Market</Option>
//         </Select>
//       </Form.Item>
//       <Form.Item>
//         <Space>
//           <Button onClick={() => closeModal('trends', true)}>Cancel</Button>
//           <Button type="primary" htmlType="submit" style={{ backgroundColor: '#4C924D', borderColor: '#4C924D' }}>
//             Update
//           </Button>
//         </Space>
//       </Form.Item>
//     </Form>
//   );

//   // Form for Mortgage Tools (Create)
//   const MortgageCreateForm = () => (
//     <Form form={form} layout="vertical" onFinish={handleSubmit}>
//       <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Please enter a name' }]}>
//         <Input />
//       </Form.Item>
//       <Form.Item name="description" label="Description" rules={[{ required: true, message: 'Please enter a description' }]}>
//         <Input.TextArea rows={4} />
//       </Form.Item>
//       <Form.Item name="ctaName" label="CTA Name" rules={[{ required: true, message: 'Please enter a CTA name' }]}>
//         <Input />
//       </Form.Item>
//       <Form.Item name="ctaLink" label="CTA Link" rules={[{ required: true, message: 'Please enter a CTA link' }]}>
//         <Input />
//       </Form.Item>
//       <Form.Item>
//         <Space>
//           <Button onClick={() => closeModal('mortgage')}>Cancel</Button>
//           <Button type="primary" htmlType="submit" style={{ backgroundColor: '#4C924D', borderColor: '#4C924D' }}>
//             Create
//           </Button>
//         </Space>
//       </Form.Item>
//     </Form>
//   );

//   // Form for Mortgage Tools (Update)
//   const MortgageUpdateForm = () => (
//     <Form form={form} layout="vertical" onFinish={handleSubmit}>
//       <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Please enter a name' }]}>
//         <Input />
//       </Form.Item>
//       <Form.Item name="description" label="Description" rules={[{ required: true, message: 'Please enter a description' }]}>
//         <Input.TextArea rows={4} />
//       </Form.Item>
//       <Form.Item name="ctaName" label="CTA Name" rules={[{ required: true, message: 'Please enter a CTA name' }]}>
//         <Input />
//       </Form.Item>
//       <Form.Item name="ctaLink" label="CTA Link" rules={[{ required: true, message: 'Please enter a CTA link' }]}>
//         <Input />
//       </Form.Item>
//       <Form.Item>
//         <Space>
//           <Button onClick={() => closeModal('mortgage', true)}>Cancel</Button>
//           <Button type="primary" htmlType="submit" style={{ backgroundColor: '#4C924D', borderColor: '#4C924D' }}>
//             Update
//           </Button>
//         </Space>
//       </Form.Item>
//     </Form>
//   );

//   // Render Content Area for Market Trends and Mortgage Tools
//   const renderTableContent = (section, data, columns, loading, error) => {
//     if (loading) {
//       return (
//          <Card className="flex justify-center items-center h-64">
//            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
//         </Card>
//       );
//     }
//     if (error) {
//       return <Alert message={error} type="error" showIcon className="m-4" />;
//     }
//     return (
//       <>
//         <Card bordered={false} className="shadow-sm">
//           <div className="px-3 py-3">
//             <h3 className="text-base font-medium text-[#416577]">
//               {section === 'trends' ? 'Market Trends' : 'Mortgage Tools'}
//             </h3>
//           </div>
//           <Table
//             columns={columns}
//             dataSource={data}
//             rowKey="id"
//             pagination={false}
//             size="small"
//             bordered
//             className="border-[#416577]/20"
//           />
//         </Card>
//         <Card bordered={false} className="shadow-sm">
//           <div className="flex justify-between items-center">
//             <Space>
//               <span className="text-sm text-[#416577]/60">Show</span>
//               <Select
//                 value={pagination[section].limit}
//                 onChange={(value) => handlePageChange(section, 1, value)}
//                 size="small"
//                 style={{ width: 80 }}
//               >
//                 {PAGE_SIZE_OPTIONS.map((size) => (
//                   <Option key={size} value={size}>
//                     {size}
//                   </Option>
//                 ))}
//               </Select>
//               <span className="text-sm text-[#416577]/60">entries</span>
//             </Space>
//             <Pagination
//               current={pagination[section].page}
//               pageSize={pagination[section].limit}
//               total={pagination[section].total}
//               onChange={(page, pageSize) => handlePageChange(section, page, pageSize)}
//               showSizeChanger={false}
//               size="small"
//               showTotal={(total, range) => `Page ${range[0]}-${range[1]} of ${total}`}
//               style={{ color: '#416577' }}
//             />
//           </div>
//         </Card>
//       </>
//     );
//   };

//   return (
//     <div className="p-3 space-y-3">
//       <Card bordered={false} className="shadow-sm" style={{ borderBottom: '2px solid #41657733' }}>
//         <Tabs
//           activeKey={activeTab}
//           onChange={handleTabChange}
//           tabBarStyle={{ marginBottom: '-2px', borderBottom: 'none' }}
//         >
//           <TabPane
//             tab={
//               <span className="flex items-center text-sm">
//                 <Home size={16} className="mr-1" />
//                 Home Hero
//               </span>
//             }
//             key="1"
//             style={{ borderBottom: activeTab === '1' ? '2px solid #4C924D' : 'none', color: activeTab === '1' ? '#4C924D' : '#41657799' }}
//           />
//           <TabPane
//             tab={
//               <span className="flex items-center text-sm">
//                 <Code size={16} className="mr-1" />
//                 Development Platform
//               </span>
//             }
//             key="2"
//             style={{ borderBottom: activeTab === '2' ? '2px solid #4C924D' : 'none', color: activeTab === '2' ? '#4C924D' : '#41657799' }}
//           />
//           <TabPane
//             tab={
//               <span className="flex items-center text-sm">
//                 <TrendingUp size={16} className="mr-1" />
//                 Market Trends
//               </span>
//             }
//             key="3"
//             style={{ borderBottom: activeTab === '3' ? '2px solid #4C924D' : 'none', color: activeTab === '3' ? '#4C924D' : '#41657799' }}
//           />
//           <TabPane
//             tab={
//               <span className="flex items-center text-sm">
//                 <Calculator size={16} className="mr-1" />
//                 Mortgage Tools
//               </span>
//             }
//             key="4"
//             style={{ borderBottom: activeTab === '4' ? '2px solid #4C924D' : 'none', color: activeTab === '4' ? '#4C924D' : '#41657799' }}
//           />
//         </Tabs>
//       </Card>
//       {activeTab === '1' && (
//         <>
//           <Card bordered={false} className="shadow-sm">
//             <Button
//               type="primary"
//               onClick={fetchHeroBanner}
//               loading={loading.hero}
//               style={{ backgroundColor: '#4C924D', borderColor: '#4C924D' }}
//             >
//               Refresh Hero Banner
//             </Button>
//           </Card>
//           {renderHeroContent()}
//           <Modal
//             title="Edit Hero Banner"
//             open={modalVisible.hero}
//             onCancel={() => closeModal('hero')}
//             footer={null}
//           >
//             <HeroForm />
//           </Modal>
//         </>
//       )}
//       {activeTab === '2' && (
//         <>
//           <Card bordered={false} className="shadow-sm">
//             <Button
//               type="primary"
//               onClick={fetchDevelopmentPlatform}
//               loading={loading.development}
//               style={{ backgroundColor: '#4C924D', borderColor: '#4C924D' }}
//             >
//               Refresh Development Platform
//             </Button>
//           </Card>
//           {renderDevelopmentContent()}
//           <Modal
//             title="Edit Development Platform"
//             open={modalVisible.development}
//             onCancel={() => closeModal('development')}
//             footer={null}
//           >
//             <DevelopmentForm />
//           </Modal>
//         </>
//       )}
//       {activeTab === '3' && (
//         <>
//           <Card bordered={false} className="shadow-sm">
//             <Space>
//               <Button
//                 type="primary"
//                 onClick={fetchMarketTrends}
//                 loading={loading.trends}
//                 style={{ backgroundColor: '#4C924D', borderColor: '#4C924D' }}
//               >
//                 Refresh Market Trends
//               </Button>
//               <Button
//                 type="default"
//                 onClick={() => openModal('trends')}
//               >
//                 Add New
//               </Button>
//             </Space>
//           </Card>
//           {renderTableContent('trends', marketTrends, trendsColumns, loading.trends, error.trends)}
//           <Modal
//             title="Create Market Trend"
//             open={modalVisible.trends}
//             onCancel={() => closeModal('trends')}
//             footer={null}
//           >
//             <TrendsCreateForm />
//           </Modal>
//           <Modal
//             title="Edit Market Trend"
//             open={modalVisible.trendsUpdate}
//             onCancel={() => closeModal('trends', true)}
//             footer={null}
//           >
//             <TrendsUpdateForm />
//           </Modal>
//         </>
//       )}
//       {activeTab === '4' && (
//         <>
//           <Card bordered={false} className="shadow-sm">
//             <Space>
//               <Button
//                 type="primary"
//                 onClick={fetchMortgageTools}
//                 loading={loading.mortgage}
//                 style={{ backgroundColor: '#4C924D', borderColor: '#4C924D' }}
//               >
//                 Refresh Mortgage Tools
//               </Button>
//               <Button
//                 type="default"
//                 onClick={() => openModal('mortgage')}
//               >
//                 Add New
//               </Button>
//             </Space>
//           </Card>
//           {renderTableContent('mortgage', mortgageTools, mortgageColumns, loading.mortgage, error.mortgage)}
//           <Modal
//             title="Create Mortgage Tool"
//             open={modalVisible.mortgage}
//             onCancel={() => closeModal('mortgage')}
//             footer={null}
//           >
//             <MortgageCreateForm />
//           </Modal>
//           <Modal
//             title="Edit Mortgage Tool"
//             open={modalVisible.mortgageUpdate}
//             onCancel={() => closeModal('mortgage', true)}
//             footer={null}
//           >
//             <MortgageUpdateForm />
//           </Modal>
//         </>
//       )}
//     </div>
//   );
// };

// export default CMSmenu;

import {
  Alert,
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  message,
  Modal,
  Pagination,
  Select,
  Space,
  Table,
  Tabs,
  Upload,
} from "antd";
import {
  Calculator,
  Code,
  Home,
  Newspaper,
  Pencil,
  Trash,
  TrendingUp,
  Upload as UploadIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { LiaSellsy } from "react-icons/lia";
import { apiRequest } from "../../../lib/apiRequest";
import BlogManagement from "../blog/BlogManagement";
import FaqsManagement from "../faqs/FaqsManagement";
import MarketAnalysisManage from "../market-analysis/MarketAnalysisManage";
import PressManagement from "../press/PressManagement";
import SellsPage from "./sells_page/SellsPage";
import SellerResources from "./sells_page/SellerResources";

const { TabPane } = Tabs;
const { Option } = Select;
const { confirm } = Modal;

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

const CMSmenu = () => {
  const [activeTab, setActiveTab] = useState("1");
  const [heroBanner, setHeroBanner] = useState(null);
  const [developmentPlatform, setDevelopmentPlatform] = useState(null);
  const [marketTrends, setMarketTrends] = useState([]);
  const [mortgageTools, setMortgageTools] = useState([]);
  const [loading, setLoading] = useState({
    hero: false,
    development: false,
    trends: false,
    mortgage: false,
  });
  const [error, setError] = useState({
    hero: null,
    development: null,
    trends: null,
    mortgage: null,
  });
  const [modalVisible, setModalVisible] = useState({
    hero: false,
    development: false,
    trends: false,
    mortgage: false,
    trendsUpdate: false,
    mortgageUpdate: false,
  });
  const [currentItem, setCurrentItem] = useState({});
  const [form] = Form.useForm();
  const [pagination, setPagination] = useState({
    trends: { total: 0, page: 1, limit: PAGE_SIZE_OPTIONS[0] },
    mortgage: { total: 0, page: 1, limit: PAGE_SIZE_OPTIONS[0] },
  });

  // Fetch Hero Banner
  const fetchHeroBanner = async () => {
    setLoading((prev) => ({ ...prev, hero: true }));
    setError((prev) => ({ ...prev, hero: null }));
    try {
      const response = await apiRequest.get("/hero-banner");
      if (response.data.success) {
        setHeroBanner(response.data.data[0] || null);
        message.success("Hero Banner data loaded successfully");
      } else {
        setError((prev) => ({
          ...prev,
          hero: "Failed to load Hero Banner data",
        }));
      }
    } catch (error) {
      setError((prev) => ({
        ...prev,
        hero: "Error fetching Hero Banner data",
      }));
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, hero: false }));
    }
  };

  // Fetch Development Platform
  const fetchDevelopmentPlatform = async () => {
    setLoading((prev) => ({ ...prev, development: true }));
    setError((prev) => ({ ...prev, development: null }));
    try {
      const response = await apiRequest.get("/development-platform");
      if (response.data.success) {
        setDevelopmentPlatform(response.data.data[0] || null);
        message.success("Development Platform data loaded successfully");
      } else {
        setError((prev) => ({
          ...prev,
          development: "Failed to load Development Platform data",
        }));
      }
    } catch (error) {
      setError((prev) => ({
        ...prev,
        development: "Error fetching Development Platform data",
      }));
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, development: false }));
    }
  };

  // Fetch Market Trends
  const fetchMarketTrends = async () => {
    setLoading((prev) => ({ ...prev, trends: true }));
    setError((prev) => ({ ...prev, trends: null }));
    try {
      const query = `/market-trends?page=${pagination.trends.page}&limit=${pagination.trends.limit}`;
      const response = await apiRequest.get(query);
      if (response.data.success) {
        setMarketTrends(response.data.data);
        setPagination((prev) => ({
          ...prev,
          trends: {
            total: response.data.pagination.total || 0,
            page: response.data.pagination.page || pagination.trends.page,
            limit: response.data.pagination.limit || pagination.trends.limit,
          },
        }));
        message.success("Market Trends data loaded successfully");
      } else {
        setError((prev) => ({
          ...prev,
          trends: "Failed to load Market Trends data",
        }));
      }
    } catch (error) {
      setError((prev) => ({
        ...prev,
        trends: "Error fetching Market Trends data",
      }));
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, trends: false }));
    }
  };

  // Fetch Mortgage Tools
  const fetchMortgageTools = async () => {
    setLoading((prev) => ({ ...prev, mortgage: true }));
    setError((prev) => ({ ...prev, mortgage: null }));
    try {
      const query = `/mortage-tools?page=${pagination.mortgage.page}&limit=${pagination.mortgage.limit}`;
      const response = await apiRequest.get(query);
      if (response.data.success) {
        setMortgageTools(response.data.data);
        setPagination((prev) => ({
          ...prev,
          mortgage: {
            total: response.data.pagination.total || 0,
            page: response.data.pagination.page || pagination.mortgage.page,
            limit: response.data.pagination.limit || pagination.mortgage.limit,
          },
        }));
        message.success("Mortgage Tools data loaded successfully");
      } else {
        setError((prev) => ({
          ...prev,
          mortgage: "Failed to load Mortgage Tools data",
        }));
      }
    } catch (error) {
      setError((prev) => ({
        ...prev,
        mortgage: "Error fetching Mortgage Tools data",
      }));
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, mortgage: false }));
    }
  };

  // Delete Market Trend
  const deleteMarketTrend = (id) => {
    confirm({
      title: "Are you sure you want to delete this Market Trend?",
      content: "This action cannot be undone.",
      okText: "Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          const response = await apiRequest.delete(`/market-trends/${id}`);
          if (response.data.success) {
            message.success("Market Trend deleted successfully");
            fetchMarketTrends();
          } else {
            message.error("Failed to delete Market Trend");
          }
        } catch (error) {
          message.error("Error deleting Market Trend");
          console.error(error);
        }
      },
    });
  };

  // Delete Mortgage Tool
  const deleteMortgageTool = (id) => {
    confirm({
      title: "Are you sure you want to delete this Mortgage Tool?",
      content: "This action cannot be undone.",
      okText: "Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          const response = await apiRequest.delete(`/mortage-tools/${id}`);
          if (response.data.success) {
            message.success("Mortgage Tool deleted successfully");
            fetchMortgageTools();
          } else {
            message.error("Failed to delete Mortgage Tool");
          }
        } catch (error) {
          message.error("Error deleting Mortgage Tool");
          console.error(error);
        }
      },
    });
  };

  // Load Hero Banner on initial mount
  useEffect(() => {
    fetchHeroBanner();
  }, []);

  // Handle Tab Change
  const handleTabChange = (key) => {
    setActiveTab(key);
    if (key === "2") {
      fetchDevelopmentPlatform();
    } else if (key === "3") {
      fetchMarketTrends();
    } else if (key === "4") {
      fetchMortgageTools();
    }
  };

  // Open Modal for Edit/Create
  const openModal = (section, item = {}, isUpdate = false) => {
    setCurrentItem({ ...item, section, isUpdate });
    form.setFieldsValue(item);
    setModalVisible((prev) => ({
      ...prev,
      [section + (isUpdate ? "Update" : "")]: true,
    }));
  };

  // Close Modal
  const closeModal = (section, isUpdate = false) => {
    setModalVisible((prev) => ({
      ...prev,
      [section + (isUpdate ? "Update" : "")]: false,
    }));
    setCurrentItem({});
    form.resetFields();
  };

  // Handle Form Submission
  const handleSubmit = async (values) => {
    const { section, id, isUpdate } = currentItem;
    const formData = new FormData();
    Object.keys(values).forEach((key) => {
      if (key === "image" && values[key]?.file) {
        formData.append(key, values[key].file);
      } else if (values[key] !== undefined) {
        formData.append(key, values[key]);
      }
    });
    if (id) formData.append("id", id);

    try {
      let response;
      if (section === "hero") {
        response = await apiRequest.put("/hero-banner", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (response.data.success) {
          setHeroBanner(response.data.data[0] || null);
          message.success("Hero Banner updated successfully");
          fetchHeroBanner();
        }
      } else if (section === "development") {
        response = await apiRequest.put("/development-platform", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (response.data.success) {
          setDevelopmentPlatform(response.data.data[0] || null);
          message.success("Development Platform updated successfully");
          fetchDevelopmentPlatform();
        }
      } else if (section === "trends") {
        if (isUpdate) {
          response = await apiRequest.put(`/market-trends/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          if (response.data.success) {
            message.success("Market Trend updated successfully");
            fetchMarketTrends();
          }
        } else {
          response = await apiRequest.post("/market-trends", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          if (response.data.success) {
            message.success("Market Trend created successfully");
            fetchMarketTrends();
          }
        }
      } else if (section === "mortgage") {
        if (isUpdate) {
          response = await apiRequest.put(`/mortage-tools/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          if (response.data.success) {
            message.success("Mortgage Tool updated successfully");
            fetchMortgageTools();
          }
        } else {
          response = await apiRequest.post("/mortage-tools", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          if (response.data.success) {
            message.success("Mortgage Tool created successfully");
            fetchMortgageTools();
          }
        }
      }
      closeModal(section, isUpdate);
    } catch (error) {
      message.error(
        `Error ${isUpdate ? "updating" : "creating"} ${section} item`
      );
      console.error(error);
    }
  };

  // Pagination Handlers
  const handlePageChange = (section, page, pageSize) => {
    setPagination((prev) => ({
      ...prev,
      [section]: { ...prev[section], page, limit: pageSize },
    }));
  };

  // Refetch Market Trends when pagination changes
  useEffect(() => {
    if (activeTab === "3") {
      fetchMarketTrends();
    }
  }, [pagination.trends.page, pagination.trends.limit, activeTab]);

  // Refetch Mortgage Tools when pagination changes
  useEffect(() => {
    if (activeTab === "4") {
      fetchMortgageTools();
    }
  }, [pagination.mortgage.page, pagination.mortgage.limit, activeTab]);

  // Columns for Market Trends Table
  const trendsColumns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },
    {
      title: "Day",
      dataIndex: "day",
      key: "day",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small">
          <Button
            type="text"
            icon={<Pencil size={16} className="text-[#E1C521]" />}
            onClick={() => openModal("trends", record, true)}
            className="hover:text-[#E1C521]/80"
          />
          <Button
            type="text"
            icon={<Trash size={16} className="text-[#FF4D4F]" />}
            onClick={() => deleteMarketTrend(record.id)}
            className="hover:text-[#FF4D4F]/80"
          />
        </Space>
      ),
    },
  ];

  // Columns for Mortgage Tools Table
  const mortgageColumns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },
    {
      title: "CTA Name",
      dataIndex: "ctaName",
      key: "ctaName",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },
    {
      title: "CTA Link",
      dataIndex: "ctaLink",
      key: "ctaLink",
      render: (text) => <span className="text-sm text-[#416577]">{text}</span>,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small">
          <Button
            type="text"
            icon={<Pencil size={16} className="text-[#E1C521]" />}
            onClick={() => openModal("mortgage", record, true)}
            className="hover:text-[#E1C521]/80"
          />
          <Button
            type="text"
            icon={<Trash size={16} className="text-[#FF4D4F]" />}
            onClick={() => deleteMortgageTool(record.id)}
            className="hover:text-[#FF4D4F]/80"
          />
        </Space>
      ),
    },
  ];

  // Render Hero Banner Content
  const renderHeroContent = () => {
    if (loading.hero) {
      return (
        <Card className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
        </Card>
      );
    }
    if (error.hero) {
      return (
        <Alert message={error.hero} type="error" showIcon className="m-4" />
      );
    }
    if (!heroBanner) {
      return <p className="text-sm text-[#416577]/60">No data available</p>;
    }
    return (
      <Card
        bordered={false}
        className="shadow-sm hover:shadow-md transition-shadow duration-300"
        style={{ backgroundColor: "#F9FAFB", borderRadius: 8 }}
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <img
            src={heroBanner.image}
            alt="Hero Banner"
            style={{
              width: 200,
              height: 150,
              objectFit: "cover",
              borderRadius: 8,
            }}
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-[#416577] mb-2">
              {heroBanner.title}
            </h3>
            <p className="text-sm text-[#416577]/60 mb-4">
              {heroBanner.description}
            </p>
            <Button
              type="text"
              icon={<Pencil size={16} />}
              onClick={() => openModal("hero", heroBanner)}
              style={{
                backgroundColor: "#4C924D",
                borderColor: "#4C924D",
                color: "#fff",
              }}
            >
              Edit
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  // Render Development Platform Content
  const renderDevelopmentContent = () => {
    if (loading.development) {
      return (
        <Card className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
        </Card>
      );
    }
    if (error.development) {
      return (
        <Alert
          message={error.development}
          type="error"
          showIcon
          className="m-4"
        />
      );
    }
    if (!developmentPlatform) {
      return <p className="text-sm text-[#416577]/60">No data available</p>;
    }
    return (
      <Card
        bordered={false}
        className="shadow-sm hover:shadow-md transition-shadow duration-300"
        style={{ backgroundColor: "#F9FAFB", borderRadius: 8 }}
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <img
            src={developmentPlatform.image}
            alt="Development Platform"
            style={{
              width: 200,
              height: 150,
              objectFit: "cover",
              borderRadius: 8,
            }}
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-[#416577] mb-2">
              {developmentPlatform.title}
            </h3>
            <p className="text-sm text-[#416577]/60 mb-2">
              {developmentPlatform.description}
            </p>
            <p className="text-sm text-[#416577]/60 mb-2">
              iOS Link:{" "}
              <a href={developmentPlatform.iosLink} className="text-[#4C924D]">
                {developmentPlatform.iosLink}
              </a>
            </p>
            <p className="text-sm text-[#416577]/60 mb-4">
              Android Link:{" "}
              <a
                href={developmentPlatform.androidLink}
                className="text-[#4C924D]"
              >
                {developmentPlatform.androidLink}
              </a>
            </p>
            <Button
              type="text"
              icon={<Pencil size={16} />}
              onClick={() => openModal("development", developmentPlatform)}
              style={{
                backgroundColor: "#4C924D",
                borderColor: "#4C924D",
                color: "#fff",
              }}
            >
              Edit
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  // Form for Hero Banner
  const HeroForm = () => (
    <Form form={form} layout="vertical" onFinish={handleSubmit}>
      <Form.Item
        name="title"
        label="Title"
        rules={[{ required: true, message: "Please enter a title" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="description"
        label="Description"
        rules={[{ required: true, message: "Please enter a description" }]}
      >
        <Input.TextArea rows={4} />
      </Form.Item>
      <Form.Item name="image" label="Image" valuePropName="file">
        <Upload
          accept="image/*"
          beforeUpload={() => false}
          maxCount={1}
          listType="picture"
        >
          <Button icon={<UploadIcon size={16} className="text-[#416577]" />}>
            Upload Image
          </Button>
        </Upload>
      </Form.Item>
      <Form.Item>
        <Space>
          <Button onClick={() => closeModal("hero")}>Cancel</Button>
          <Button
            type="primary"
            htmlType="submit"
            style={{ backgroundColor: "#4C924D", borderColor: "#4C924D" }}
          >
            Update
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );

  // Form for Development Platform
  const DevelopmentForm = () => (
    <Form form={form} layout="vertical" onFinish={handleSubmit}>
      <Form.Item
        name="title"
        label="Title"
        rules={[{ required: true, message: "Please enter a title" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="description"
        label="Description"
        rules={[{ required: true, message: "Please enter a description" }]}
      >
        <Input.TextArea rows={4} />
      </Form.Item>
      <Form.Item
        name="iosLink"
        label="iOS Link"
        rules={[{ required: true, message: "Please enter an iOS link" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="androidLink"
        label="Android Link"
        rules={[{ required: true, message: "Please enter an Android link" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item name="image" label="Image" valuePropName="file">
        <Upload
          accept="image/*"
          beforeUpload={() => false}
          maxCount={1}
          listType="picture"
        >
          <Button icon={<UploadIcon size={16} className="text-[#416577]" />}>
            Upload Image
          </Button>
        </Upload>
      </Form.Item>
      <Form.Item>
        <Space>
          <Button onClick={() => closeModal("development")}>Cancel</Button>
          <Button
            type="primary"
            htmlType="submit"
            style={{ backgroundColor: "#4C924D", borderColor: "#4C924D" }}
          >
            Update
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );

  // Form for Market Trends (Create)
  const TrendsCreateForm = () => (
    <Form form={form} layout="vertical" onFinish={handleSubmit}>
      <Form.Item
        name="name"
        label="Name"
        rules={[{ required: true, message: "Please enter a name" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="price"
        label="Price"
        rules={[{ required: true, message: "Please enter a price" }]}
      >
        <InputNumber min={0} style={{ width: "100%" }} />
      </Form.Item>
      <Form.Item
        name="day"
        label="Day"
        rules={[{ required: true, message: "Please enter a day" }]}
      >
        <InputNumber min={0} style={{ width: "100%" }} />
      </Form.Item>
      <Form.Item
        name="status"
        label="Status"
        rules={[{ required: true, message: "Please select a status" }]}
      >
        <Select>
          <Option value="Balanced">Balanced</Option>
          <Option value="Seller's Market">Seller's Market</Option>
          <Option value="Buyer's Market">Buyer's Market</Option>
        </Select>
      </Form.Item>
      <Form.Item>
        <Space>
          <Button onClick={() => closeModal("trends")}>Cancel</Button>
          <Button
            type="primary"
            htmlType="submit"
            style={{ backgroundColor: "#4C924D", borderColor: "#4C924D" }}
          >
            Create
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );

  // Form for Market Trends (Update)
  const TrendsUpdateForm = () => (
    <Form form={form} layout="vertical" onFinish={handleSubmit}>
      <Form.Item
        name="name"
        label="Name"
        rules={[{ required: true, message: "Please enter a name" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="price"
        label="Price"
        rules={[{ required: true, message: "Please enter a price" }]}
      >
        <InputNumber min={0} style={{ width: "100%" }} />
      </Form.Item>
      <Form.Item
        name="day"
        label="Day"
        rules={[{ required: true, message: "Please enter a day" }]}
      >
        <InputNumber min={0} style={{ width: "100%" }} />
      </Form.Item>
      <Form.Item
        name="status"
        label="Status"
        rules={[{ required: true, message: "Please select a status" }]}
      >
        <Select>
          <Option value="Balanced">Balanced</Option>
          <Option value="Seller's Market">Seller's Market</Option>
          <Option value="Buyer's Market">Buyer's Market</Option>
        </Select>
      </Form.Item>
      <Form.Item>
        <Space>
          <Button onClick={() => closeModal("trends", true)}>Cancel</Button>
          <Button
            type="primary"
            htmlType="submit"
            style={{ backgroundColor: "#4C924D", borderColor: "#4C924D" }}
          >
            Update
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );

  // Form for Mortgage Tools (Create)
  const MortgageCreateForm = () => (
    <Form form={form} layout="vertical" onFinish={handleSubmit}>
      <Form.Item
        name="name"
        label="Name"
        rules={[{ required: true, message: "Please enter a name" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="description"
        label="Description"
        rules={[{ required: true, message: "Please enter a description" }]}
      >
        <Input.TextArea rows={4} />
      </Form.Item>
      <Form.Item
        name="ctaName"
        label="CTA Name"
        rules={[{ required: true, message: "Please enter a CTA name" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="ctaLink"
        label="CTA Link"
        rules={[{ required: true, message: "Please enter a CTA link" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item>
        <Space>
          <Button onClick={() => closeModal("mortgage")}>Cancel</Button>
          <Button
            type="primary"
            htmlType="submit"
            style={{ backgroundColor: "#4C924D", borderColor: "#4C924D" }}
          >
            Create
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );

  // Form for Mortgage Tools (Update)
  const MortgageUpdateForm = () => (
    <Form form={form} layout="vertical" onFinish={handleSubmit}>
      <Form.Item
        name="name"
        label="Name"
        rules={[{ required: true, message: "Please enter a name" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="description"
        label="Description"
        rules={[{ required: true, message: "Please enter a description" }]}
      >
        <Input.TextArea rows={4} />
      </Form.Item>
      <Form.Item
        name="ctaName"
        label="CTA Name"
        rules={[{ required: true, message: "Please enter a CTA name" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="ctaLink"
        label="CTA Link"
        rules={[{ required: true, message: "Please enter a CTA link" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item>
        <Space>
          <Button onClick={() => closeModal("mortgage", true)}>Cancel</Button>
          <Button
            type="primary"
            htmlType="submit"
            style={{ backgroundColor: "#4C924D", borderColor: "#4C924D" }}
          >
            Update
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );

  // Render Content Area for Market Trends and Mortgage Tools
  const renderTableContent = (section, data, columns, loading, error) => {
    if (loading) {
      return (
        <Card className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4C924D]"></div>
        </Card>
      );
    }
    if (error) {
      return <Alert message={error} type="error" showIcon className="m-4" />;
    }
    return (
      <>
        <Card bordered={false} className="shadow-sm">
          <div className="px-3 py-3">
            <h3 className="text-base font-medium text-[#416577]">
              {section === "trends" ? "Market Trends" : "Mortgage Tools"}
            </h3>
          </div>
          <Table
            columns={columns}
            dataSource={data}
            rowKey="id"
            pagination={false}
            size="small"
            bordered
            className="border-[#416577]/20"
          />
        </Card>
        <Card bordered={false} className="shadow-sm">
          <div className="flex justify-between items-center">
            <Space>
              <span className="text-sm text-[#416577]/60">Show</span>
              <Select
                value={pagination[section].limit}
                onChange={(value) => handlePageChange(section, 1, value)}
                size="small"
                style={{ width: 80 }}
              >
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <Option key={size} value={size}>
                    {size}
                  </Option>
                ))}
              </Select>
              <span className="text-sm text-[#416577]/60">entries</span>
            </Space>
            <Pagination
              current={pagination[section].page}
              pageSize={pagination[section].limit}
              total={pagination[section].total}
              onChange={(page, pageSize) =>
                handlePageChange(section, page, pageSize)
              }
              showSizeChanger={false}
              size="small"
              showTotal={(total, range) =>
                `Page ${range[0]}-${range[1]} of ${total}`
              }
              style={{ color: "#416577" }}
            />
          </div>
        </Card>
      </>
    );
  };

  return (
    <div className="p-3 space-y-3">
      <Card
        bordered={false}
        className="shadow-sm"
        style={{ borderBottom: "2px solid #41657733" }}
      >
        <Tabs
          activeKey={activeTab}
          onChange={handleTabChange}
          tabBarStyle={{ marginBottom: "-2px", borderBottom: "none" }}
        >
          <TabPane
            tab={
              <span className="flex items-center text-sm">
                <Home size={16} className="mr-1" />
                Home Hero
              </span>
            }
            key="1"
            style={{
              borderBottom: activeTab === "1" ? "2px solid #4C924D" : "none",
              color: activeTab === "1" ? "#4C924D" : "#41657799",
            }}
          />
          <TabPane
            tab={
              <span className="flex items-center text-sm">
                <Code size={16} className="mr-1" />
                Development Platform
              </span>
            }
            key="2"
            style={{
              borderBottom: activeTab === "2" ? "2px solid #4C924D" : "none",
              color: activeTab === "2" ? "#4C924D" : "#41657799",
            }}
          />
          <TabPane
            tab={
              <span className="flex items-center text-sm">
                <TrendingUp size={16} className="mr-1" />
                Market Trends
              </span>
            }
            key="3"
            style={{
              borderBottom: activeTab === "3" ? "2px solid #4C924D" : "none",
              color: activeTab === "3" ? "#4C924D" : "#41657799",
            }}
          />
          <TabPane
            tab={
              <span className="flex items-center text-sm">
                <Calculator size={16} className="mr-1" />
                Mortgage Tools
              </span>
            }
            key="4"
            style={{
              borderBottom: activeTab === "4" ? "2px solid #4C924D" : "none",
              color: activeTab === "4" ? "#4C924D" : "#41657799",
            }}
          />
          <TabPane
            tab={
              <span className="flex items-center text-sm">
                <Pencil size={16} className="mr-1" />
                Blog Management
              </span>
            }
            key="5"
            style={{
              borderBottom: activeTab === "5" ? "2px solid #4C924D" : "none",
              color: activeTab === "5" ? "#4C924D" : "#41657799",
            }}
          />

          <TabPane
            tab={
              <span className="flex items-center text-sm">
                <Newspaper size={16} className="mr-1" />
                Press Management
              </span>
            }
            key="6"
            style={{
              borderBottom: activeTab === "6" ? "2px solid #4C924D" : "none",
              color: activeTab === "6" ? "#4C924D" : "#41657799",
            }}
          />
          <TabPane
            tab={
              <span className="flex items-center text-sm">
                <Newspaper size={16} className="mr-1" />
                Market Analysis
              </span>
            }
            key="7"
            style={{
              borderBottom: activeTab === "7" ? "2px solid #4C924D" : "none",
              color: activeTab === "7" ? "#4C924D" : "#41657799",
            }}
          />
          <TabPane
            tab={
              <span className="flex items-center text-sm">
                <LiaSellsy size={16} className="mr-1" />
                Sells Page
              </span>
            }
            key="8"
            style={{
              borderBottom: activeTab === "7" ? "2px solid #4C924D" : "none",
              color: activeTab === "7" ? "#4C924D" : "#41657799",
            }}
          />
          <TabPane
            tab={
              <span className="flex items-center text-sm">
                <LiaSellsy size={16} className="mr-1" />
                Seller Resources
              </span>
            }
            key="9"
            style={{
              borderBottom: activeTab === "7" ? "2px solid #4C924D" : "none",
              color: activeTab === "7" ? "#4C924D" : "#41657799",
            }}
          />
          <TabPane
            tab={
              <span className="flex items-center text-sm">
                <Pencil size={16} className="mr-1" />
                Faqs Management
              </span>
            }
            key="10"
            style={{
              borderBottom: activeTab === "9" ? "2px solid #4C924D" : "none",
              color: activeTab === "9" ? "#4C924D" : "#41657799",
            }}
          />
        </Tabs>
      </Card>
      {activeTab === "1" && (
        <>
          <Card bordered={false} className="shadow-sm">
            <Button
              type="primary"
              onClick={fetchHeroBanner}
              loading={loading.hero}
              style={{ backgroundColor: "#4C924D", borderColor: "#4C924D" }}
            >
              Refresh Hero Banner
            </Button>
          </Card>
          {renderHeroContent()}
          <Modal
            title="Edit Hero Banner"
            open={modalVisible.hero}
            onCancel={() => closeModal("hero")}
            footer={null}
          >
            <HeroForm />
          </Modal>
        </>
      )}
      {activeTab === "2" && (
        <>
          <Card bordered={false} className="shadow-sm">
            <Button
              type="primary"
              onClick={fetchDevelopmentPlatform}
              loading={loading.development}
              style={{ backgroundColor: "#4C924D", borderColor: "#4C924D" }}
            >
              Refresh Development Platform
            </Button>
          </Card>
          {renderDevelopmentContent()}
          <Modal
            title="Edit Development Platform"
            open={modalVisible.development}
            onCancel={() => closeModal("development")}
            footer={null}
          >
            <DevelopmentForm />
          </Modal>
        </>
      )}
      {activeTab === "3" && (
        <>
          <Card bordered={false} className="shadow-sm">
            <Space>
              <Button
                type="primary"
                onClick={fetchMarketTrends}
                loading={loading.trends}
                style={{ backgroundColor: "#4C924D", borderColor: "#4C924D" }}
              >
                Refresh Market Trends
              </Button>
              <Button type="default" onClick={() => openModal("trends")}>
                Add New
              </Button>
            </Space>
          </Card>
          {renderTableContent(
            "trends",
            marketTrends,
            trendsColumns,
            loading.trends,
            error.trends
          )}
          <Modal
            title="Create Market Trend"
            open={modalVisible.trends}
            onCancel={() => closeModal("trends")}
            footer={null}
          >
            <TrendsCreateForm />
          </Modal>
          <Modal
            title="Edit Market Trend"
            open={modalVisible.trendsUpdate}
            onCancel={() => closeModal("trends", true)}
            footer={null}
          >
            <TrendsUpdateForm />
          </Modal>
        </>
      )}
      {activeTab === "4" && (
        <>
          <Card bordered={false} className="shadow-sm">
            <Space>
              <Button
                type="primary"
                onClick={fetchMortgageTools}
                loading={loading.mortgage}
                style={{ backgroundColor: "#4C924D", borderColor: "#4C924D" }}
              >
                Refresh Mortgage Tools
              </Button>
              <Button type="default" onClick={() => openModal("mortgage")}>
                Add New
              </Button>
            </Space>
          </Card>
          {renderTableContent(
            "mortgage",
            mortgageTools,
            mortgageColumns,
            loading.mortgage,
            error.mortgage
          )}
          <Modal
            title="Create Mortgage Tool"
            open={modalVisible.mortgage}
            onCancel={() => closeModal("mortgage")}
            footer={null}
          >
            <MortgageCreateForm />
          </Modal>
          <Modal
            title="Edit Mortgage Tool"
            open={modalVisible.mortgageUpdate}
            onCancel={() => closeModal("mortgage", true)}
            footer={null}
          >
            <MortgageUpdateForm />
          </Modal>
        </>
      )}
      {activeTab === "5" && <BlogManagement />}
      {activeTab === "6" && <PressManagement />}
      {activeTab === "7" && <MarketAnalysisManage />}
      {activeTab === "8" && <SellsPage />}
      {activeTab === "9" && <SellerResources />}
      {activeTab === "10" && <FaqsManagement />}
    </div>
  );
};

export default CMSmenu;
