"use client";

import { Button, Form, Select, Table, Input, Card } from "antd";
import { useMemo, useState } from "react";
import { areas, RowData } from "@/types/competencias";
import FormularioEvidencias from "./FormularioEvidencias";
import Capturar from "./Carturar";


export default function Formulario() {
  const [form] = Form.useForm();

  const [edad, setEdad] = useState<"3" | "4" | "5">("3");
  const [area, setArea] = useState("");
  const [competencia, setCompetencia] = useState<number>();
  const [capacidad, setCapacidad] = useState("");
  const [desempeno, setDesempeno] = useState("");
  const [criterios, setCriterios] = useState("");
  const [evidencia, setEvidencia] = useState("");

  const [data, setData] = useState<RowData[]>([]);

  const areaSeleccionada = useMemo(() => {
    return areas.find((a) => a.codigo === area);
  }, [area]);

  const competenciaSeleccionada = useMemo(() => {
    return areaSeleccionada?.competencias.find((c) => c.id === competencia);
  }, [areaSeleccionada, competencia]);

  const handleEdadChange = (value: "3" | "4" | "5") => {
    setEdad(value);

    // limpiar desempeño
    setDesempeno("");

    // limpiar el Select visualmente
    form.setFieldsValue({
      desempeno: undefined,
    });
  };

  const handleAreaChange = (value: string) => {
    setArea(value);

    setCompetencia(undefined);
    setCapacidad("");
    setDesempeno("");

    form.setFieldsValue({
      competencia: undefined,
      capacidad: undefined,
      desempeno: undefined,
    });
  };

  const handleCompetenciaChange = (value: number) => {
    setCompetencia(value);

    setCapacidad("");
    setDesempeno("");

    form.setFieldsValue({
      capacidad: undefined,
      desempeno: undefined,
    });
  };

  const handleCapacidadChange = (value: string) => {
    setCapacidad(value);

    setDesempeno("");

    form.setFieldsValue({
      desempeno: undefined,
    });
  };

 const agregar = () => {
   if (!areaSeleccionada) return;
   if (!competenciaSeleccionada) return;
   if (!capacidad) return;
   if (!desempeno) return;
   if (!criterios) return;
   if (!evidencia) return;

   setData((prev) => [
     ...prev,
     {
       key: Date.now(),
       edad,
       area: areaSeleccionada.nombre,
       competencia: competenciaSeleccionada.nombre,
       capacidad,
       desempeno,
       criterios,
       evidencia,
     },
   ]);
 };

  const columns = [
    {
      title: "Edad",
      dataIndex: "edad",
    },
    {
      title: "Área",
      dataIndex: "area",
    },
    {
      title: "Competencia",
      dataIndex: "competencia",
    },
    {
      title: "Capacidad",
      dataIndex: "capacidad",
    },
    {
      title: "Desempeño",
      dataIndex: "desempeno",
    },
    { title: "Criterios", dataIndex: "criterios" },
    { title: "Evidencia", dataIndex: "evidencia" },
  ];

  return (
    <div className="w-full ">
      <div
        id="pantalla-captura"
        className="w-full  p-4 flex flex-col gap-4"
      >
        <Card title="Registro de Competencias y Evaluación">
          <Form form={form} layout="vertical" className="formulario">
            <Form.Item label="Edad" name="edad">
              <Select
                value={edad}
                onChange={handleEdadChange}
                options={[
                  { value: "3", label: "3 años" },
                  { value: "4", label: "4 años" },
                  { value: "5", label: "5 años" },
                ]}
              />
            </Form.Item>

            <Form.Item label="Área" name="area">
              <Select
                value={area}
                onChange={handleAreaChange}
                options={areas.map((a) => ({
                  value: a.codigo,
                  label: a.nombre,
                }))}
              />
            </Form.Item>

            <Form.Item label="Competencia" name="competencia">
              <Select
                value={competencia}
                disabled={!area}
                onChange={handleCompetenciaChange}
                options={
                  areaSeleccionada?.competencias.map((c) => ({
                    value: c.id,
                    label: c.nombre,
                  })) ?? []
                }
              />
            </Form.Item>

            <Form.Item label="Capacidad" name="capacidad">
              <Select
                value={capacidad}
                disabled={!competencia}
                onChange={handleCapacidadChange}
                options={
                  competenciaSeleccionada?.capacidades.map((c) => ({
                    value: c,
                    label: c,
                  })) ?? []
                }
              />
            </Form.Item>

            <Form.Item label="Desempeño" name="desempeno">
              <Select
                value={desempeno}
                disabled={!competencia}
                onChange={setDesempeno}
                options={
                  competenciaSeleccionada?.desempenos[edad].map((d) => ({
                    value: d,
                    label: d,
                  })) ?? []
                }
              />
            </Form.Item>

            <Form.Item label="Criterios de evaluación" name="criterios">
              <Input
                value={criterios}
                onChange={(e) => setCriterios(e.target.value)}
                placeholder="Escribe los criterios..."
              />
            </Form.Item>

            <Form.Item label="Evidencia" name="evidencia">
              <Input
                value={evidencia}
                onChange={(e) => setEvidencia(e.target.value)}
                placeholder="Escribe la evidencia..."
              />
            </Form.Item>

            <Button type="primary" onClick={agregar}>
              Agregar
            </Button>
          </Form>
        </Card>

        <Card>
          <Table
            pagination={false}
            scroll={{ x: "min-content" }}
            columns={columns}
            dataSource={data}
          />
        </Card>

        <FormularioEvidencias></FormularioEvidencias>
      </div>
      <div className="w-full flex justify-center">
        <Capturar></Capturar>
      </div>
    </div>
  );
}
