import  { useState } from "react";
import { Input, Table, Upload, Card, UploadFile } from "antd";
import { UploadOutlined } from "@ant-design/icons";


const EvidenciasUpload = () => {
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  return (
    <Upload
      listType="picture-card"
      fileList={fileList}
      onChange={({ fileList }) => setFileList(fileList)}
      beforeUpload={() => false}
    >
      
      {fileList.length < 1 && (
        <div>
          <UploadOutlined />
          <div style={{ marginTop: 8 }}>Subir imagen</div>
        </div>
      )}
    </Upload>
  );
};


export default function FormularioEvidencias() {
 


  const studentColumns = [
    {
      title: "Apellidos y nombres",
      dataIndex: "nombres",
      render: () => <Input.TextArea rows={2} />,
    },
    {
      title: "¿Qué hizo el niño?",
      dataIndex: "hizo",
      render: () => <Input.TextArea rows={2} />,
    },
    {
      title: "¿Qué aprendió?",
      dataIndex: "aprendio",
      render: () => <Input.TextArea rows={2} />,
    },
    {
      title: "Retroalimentación",
      dataIndex: "retro",
      render: () => <Input.TextArea rows={2} />,
    },
    {
      title: "Evidencias",
      dataIndex: "evidencias",
      render: () => <EvidenciasUpload />,
    },
  ];

  const studentData = [{ key: 1 }, { key: 2 }];

 
  const reflexionColumns = [
    {
      title: "¿Qué funcionó bien?",
      dataIndex: "funciono",
      render: () => <Input.TextArea rows={3} />,
    },
    {
      title: "¿Qué desafíos enfrenté?",
      dataIndex: "desafios",
      render: () => <Input.TextArea rows={3} />,
    },
    {
      title: "¿Qué puedo mejorar?",
      dataIndex: "mejorar",
      render: () => <Input.TextArea rows={3} />,
    },
  ];

  const reflexionData = [{ key: 1 }];

  return (
    <>
      <div>
        <Card
          title="Registro de evidencias del estudiante"
          style={{ marginBottom: 20 }}
        >
          <Table
            columns={studentColumns}
            dataSource={studentData}
            pagination={false}
            bordered
            scroll={{ x: "min-content" }}
          />
        </Card>

        <Card title="Reflexión docente">
          <Table
            columns={reflexionColumns}
            dataSource={reflexionData}
            pagination={false}
            bordered
            scroll={{ x: "min-content" }}
          />
        </Card>
      </div>
    </>
  );
}
