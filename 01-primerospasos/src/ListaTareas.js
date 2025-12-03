import React from "react";

export const ListaTareas = () => {
  const tareas = [
    { id: 1, nombre: "Aprender React", completada: true },
    { id: 2, nombre: "Crear un componente", completada: true },
    { id: 3, nombre: "Practicar con map()", completada: false },
    { id: 4, nombre: "Hacer el ejercicio", completada: false },
  ];

  // Divido las tareas según si están completas o no
  const completas = tareas.filter((t) => t.completada);
  const pendientes = tareas.filter((t) => !t.completada);

  return (
    <div>
      <h1>Mi lista de tareas</h1>

      <h2>Tareas Completadas </h2>
      <ul>
        {completas.map((t, i) => (
          <li key={t.id}> |
             |{i + 1}. ||{t.nombre}
          </li>
        ))}
      </ul>

      <h2>Tareas Pendientes </h2>
      <ul>
        {pendientes.map((t, i) => (
          <li key={t.id}>
            {i + 1}. {t.nombre} (falta hacerlo)
          </li>
        ))}
      </ul>
    </div>
  );
};