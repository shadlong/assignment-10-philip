import { Row, Col, Button } from 'antd';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <Row gutter={[16, 16]} justify="center" align="middle">
          {/* Left Column - Welcome Text */}
          <Col xs={24} md={12}>
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">Welcome</h1>
              <p className="text-gray-600">grid layout using Ant Design</p>
            </div>
          </Col>
          
          {/* Right Column - Click Me Button */}
          <Col xs={24} md={12}>
            <div className="text-center md:text-right">
              <Button 
                type="primary" 
                size="large"
                className="bg-blue-600 hover:bg-blue-700"
              >
                Click Me
              </Button>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
}
