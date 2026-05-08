import React, { useState, useEffect } from "react";

export default function CalculadoraImpresionesChile() {

  const tamanos = {
    A1: 0.5,
    A2: 0.25,
    A3: 0.125,
    A4: 0.0625,
    Carta: 0.07,
    Oficio: 0.09,
    Tabloide: 0.14,
    Personalizado: 0,
  };

  const gramajes = {
    90: 1,
    150: 1.25,
    200: 1.5,
    250: 1.8,
    300: 2.2,
  };

  const tipos = {
    "Blanco y Negro": 1,
    Color: 1.8,
    Fotográfico: 2.5,
    "Fotográfico Adhesivo": 3,
    Diamante: 3.5,
  };

  const [tamano, setTamano] = useState("A1");
  const [gramaje, setGramaje] = useState("90");
  const [tipo, setTipo] = useState("Color");
  const [cantidad, setCantidad] = useState(1);
  const [margen, setMargen] = useState(25);
  const [iva, setIva] = useState(true);
  const [descuento, setDescuento] = useState(0);
  const [modo, setModo] = useState("Universitario");
  const [ancho, setAncho] = useState(21);
  const [alto, setAlto] = useState(29.7);

  const [costoTinta, setCostoTinta] = useState(40);
  const [costoHoja, setCostoHoja] = useState(20);
  const [costoMantenimiento, setCostoMantenimiento] = useState(35);
  const [mostrarCostos, setMostrarCostos] = useState(false);

  const [tiposPapel, setTiposPapel] = useState([
    {
      nombre: "Bond Carta 75g",
      precioPack: 2000,
      cantidadHojas: 500,
      tamanoBase: "Carta",
    },
    {
      nombre: "Papel Fotográfico A4",
      precioPack: 6500,
      cantidadHojas: 20,
      tamanoBase: "A4",
    },
  ]);

  const [papelSeleccionado, setPapelSeleccionado] = useState(0);
  const [mostrarPrecios, setMostrarPrecios] = useState(false);

  const [preciosEditablesUniversitarios, setPreciosEditablesUniversitarios] = useState({
    A1BN: 1780,
    A1Color: 3200,
    A2BN: 1260,
    A2Color: 2200,
    A3BN: 300,
    A3Color: 600,
    A4BN: 36,
    A4Color: 300,
    CartaBN: 36,
    CartaColor: 250,
    OficioBN: 36,
    OficioColor: 250,
    TabloideBN: 300,
    TabloideColor: 600,
  });

  const [preciosEditablesParticulares, setPreciosEditablesParticulares] = useState({
    A1BN: 3560,
    A1Color: 5000,
    A2BN: 2200,
    A2Color: 3500,
    A3BN: 150,
    A3Color: 250,
    A4BN: 150,
    A4Color: 250,
    CartaBN: 150,
    CartaColor: 250,
    OficioBN: 180,
    OficioColor: 300,
    TabloideBN: 350,
    TabloideColor: 700,
  });

  const preciosUniversitarios = {
    A1: tipo === "Blanco y Negro"
      ? preciosEditablesUniversitarios.A1BN
      : preciosEditablesUniversitarios.A1Color,

    A2: tipo === "Blanco y Negro"
      ? preciosEditablesUniversitarios.A2BN
      : preciosEditablesUniversitarios.A2Color,

    A3: tipo === "Blanco y Negro"
      ? preciosEditablesUniversitarios.A3BN
      : preciosEditablesUniversitarios.A3Color,

    A4: tipo === "Blanco y Negro"
      ? preciosEditablesUniversitarios.A4BN
      : preciosEditablesUniversitarios.A4Color,

    Carta: tipo === "Blanco y Negro"
      ? preciosEditablesUniversitarios.CartaBN
      : preciosEditablesUniversitarios.CartaColor,

    Oficio: tipo === "Blanco y Negro"
      ? preciosEditablesUniversitarios.OficioBN
      : preciosEditablesUniversitarios.OficioColor,

    Tabloide: tipo === "Blanco y Negro"
      ? preciosEditablesUniversitarios.TabloideBN
      : preciosEditablesUniversitarios.TabloideColor,
  };

  const preciosParticulares = {
    A1: tipo === "Blanco y Negro"
      ? preciosEditablesParticulares.A1BN
      : preciosEditablesParticulares.A1Color,

    A2: tipo === "Blanco y Negro"
      ? preciosEditablesParticulares.A2BN
      : preciosEditablesParticulares.A2Color,

    A3: tipo === "Blanco y Negro"
      ? preciosEditablesParticulares.A3BN
      : preciosEditablesParticulares.A3Color,

    A4: tipo === "Blanco y Negro"
      ? preciosEditablesParticulares.A4BN
      : preciosEditablesParticulares.A4Color,

    Carta: tipo === "Blanco y Negro"
      ? preciosEditablesParticulares.CartaBN
      : preciosEditablesParticulares.CartaColor,

    Oficio: tipo === "Blanco y Negro"
      ? preciosEditablesParticulares.OficioBN
      : preciosEditablesParticulares.OficioColor,

    Tabloide: tipo === "Blanco y Negro"
      ? preciosEditablesParticulares.TabloideBN
      : preciosEditablesParticulares.TabloideColor,
  };

  const costoBaseA0 = 5000;

  const factorPersonalizado = (ancho * alto) / (84.1 * 118.9);

  const factorTamano =
    tamano === "Personalizado"
      ? factorPersonalizado
      : tamanos[tamano];

  const costoCalculado =
    costoBaseA0 *
    factorTamano *
    gramajes[gramaje] || (Number(gramaje) / 90) *
    tipos[tipo];

  const precioReferencia =
    modo === "Universitario"
      ? preciosUniversitarios[tamano]
      : preciosParticulares[tamano];

  const costoPapel =
    tamano !== "Personalizado"
      ? (precioReferencia || costoCalculado) *
        (tipo === "Fotográfico" ? 2 : 1) *
        (tipo === "Fotográfico Adhesivo" ? 2.5 : 1) *
        (tipo === "Diamante" ? 3 : 1) *
        (Number(gramaje) >= 200 ? 1.3 : 1)
      : costoCalculado;

  const papelActual = tiposPapel[papelSeleccionado];

  const costoUnitarioHoja =
    papelActual.precioPack / papelActual.cantidadHojas;

  const factorTamanoPapel =
    tamano === "A1"
      ? 4
      : tamano === "A2"
      ? 2
      : tamano === "A3"
      ? 1
      : tamano === "A4"
      ? 0.5
      : tamano === "Carta"
      ? 0.5
      : tamano === "Oficio"
      ? 0.6
      : tamano === "Tabloide"
      ? 1
      : factorTamano;

  const costoHojaReal = costoUnitarioHoja * factorTamanoPapel;

  const costoInsumos =
    (costoTinta + costoHojaReal + costoMantenimiento) * cantidad;

  const subtotal = costoPapel * cantidad;

  const margenReal = modo === "Universitario"
    ? Math.min(margen, 35)
    : margen;

  const subtotalConMargen = subtotal * (1 + margenReal / 100);

  const subtotalConDescuento = subtotalConMargen * (1 - descuento / 100);

  const total = subtotalConDescuento;

  const totalFinal = iva
    ? total
    : total / 1.19;

  const gananciaReal = total - costoInsumos;

  const precioUnitario = total / cantidad;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-yellow-50 to-pink-200 p-4 md:p-6 font-sans">
      <div className="w-full max-w-5xl mx-auto bg-white/90 backdrop-blur rounded-3xl shadow-2xl overflow-hidden border-4 border-pink-300">
        <div className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-yellow-400 text-white p-4 md:p-8">
          <h1 className="text-2xl md:text-4xl font-bold">Calculadora de Impresiones Chile</h1>
          <p className="mt-2 text-pink-100">
            Cotizador profesional para impresiones y plotter
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 p-4 md:p-8">
          <div className="space-y-6">
            <div>
              <label className="block font-semibold mb-2">Modelo de Negocio</label>
              <select
                value={modo}
                onChange={(e) => setModo(e.target.value)}
                className="w-full p-2 md:p-3 rounded-xl border-2 border-pink-200 focus:border-yellow-400 outline-none bg-white/80"
              >
                <option>Universitario</option>
                <option>Particular</option>
              </select>

              <p className="text-sm text-pink-700 mt-2">
                Universitario = precios reales inspirados en centros de fotocopiado universitarios • Particular = precios inspirados en emprendimientos reales de impresión
              </p>
            </div>
            <div>
              <label className="block font-semibold mb-2">Tamaño Hoja</label>
              <select
                value={tamano}
                onChange={(e) => setTamano(e.target.value)}
                className="w-full p-2 md:p-3 rounded-xl border-2 border-pink-200 focus:border-yellow-400 outline-none bg-white/80"
              >
                {Object.keys(tamanos).map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>

            {tamano === "Personalizado" && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-2">
                    Ancho (cm)
                  </label>
                  <input
                    type="number"
                    value={ancho}
                    onChange={(e) => setAncho(Number(e.target.value))}
                    className="w-full p-2 md:p-3 rounded-xl border-2 border-pink-200 focus:border-yellow-400 outline-none bg-white/80"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Alto (cm)
                  </label>
                  <input
                    type="number"
                    value={alto}
                    onChange={(e) => setAlto(Number(e.target.value))}
                    className="w-full p-2 md:p-3 rounded-xl border-2 border-pink-200 focus:border-yellow-400 outline-none bg-white/80"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block font-semibold mb-2">Gramaje</label>
              <input
                type="number"
                value={gramaje}
                onChange={(e) => setGramaje(e.target.value)}
                title="Gramaje personalizado del papel en g/m²"
                className="w-full p-2 md:p-3 rounded-xl border-2 border-pink-200 focus:border-yellow-400 outline-none bg-white/80"
              />

              <p className="text-sm text-pink-700 mt-2">
                Puedes ingresar cualquier gramaje personalizado.
              </p>
            </div>

            <div>
              <label className="block font-semibold mb-2">Tipo Impresión</label>
              <select
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
                className="w-full p-2 md:p-3 rounded-xl border-2 border-pink-200 focus:border-yellow-400 outline-none bg-white/80"
              >
                {Object.keys(tipos).map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-2">Cantidad</label>
              <input
                type="number"
                min="1"
                value={cantidad}
                onChange={(e) => setCantidad(Number(e.target.value))}
                className="w-full p-2 md:p-3 rounded-xl border-2 border-pink-200 focus:border-yellow-400 outline-none bg-white/80"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Margen de Ganancia (%): {margenReal}%
              </label>
              <input
  type="number"
  value={margen}
  onChange={(e) => setMargen(Number(e.target.value))}
  className="w-full p-3 rounded-xl border-2 border-pink-200"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Descuento (%): {descuento}%
              </label>
            <input
  type="number"
  value={descuento}
  onChange={(e) => setDescuento(Number(e.target.value))}
  className="w-full p-3 rounded-xl border-2 border-pink-200"
/>
            </div>

            <button
              onClick={() => setMostrarPrecios(!mostrarPrecios)}
              className="w-full bg-yellow-200 hover:bg-yellow-300 text-pink-900 font-bold py-3 rounded-2xl transition"
            >
              {mostrarPrecios
                ? "Ocultar precios base"
                : "Editar precios por tamaño"}
            </button>

            {mostrarPrecios && (
              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4 space-y-4">
                <h3 className="font-bold text-lg text-pink-900">
                  Precios editables de referencia
                </h3>

                {Object.keys(preciosEditablesUniversitarios).map((key) => (
                  <div key={key}>
                    <label className="block font-semibold mb-1 text-sm">
                      Universitario {key}
                    </label>
                    <input
                      type="number"
                      value={preciosEditablesUniversitarios[key]}
                      onChange={(e) =>
                        setPreciosEditablesUniversitarios({
                          ...preciosEditablesUniversitarios,
                          [key]: Number(e.target.value),
                        })
                      }
                      className="w-full p-2 rounded-xl border-2 border-yellow-200"
                    />
                  </div>
                ))}

                {Object.keys(preciosEditablesParticulares).map((key) => (
                  <div key={key}>
                    <label className="block font-semibold mb-1 text-sm">
                      Particular {key}
                    </label>
                    <input
                      type="number"
                      value={preciosEditablesParticulares[key]}
                      onChange={(e) =>
                        setPreciosEditablesParticulares({
                          ...preciosEditablesParticulares,
                          [key]: Number(e.target.value),
                        })
                      }
                      className="w-full p-2 rounded-xl border-2 border-yellow-200"
                    />
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setMostrarCostos(!mostrarCostos)}
              className="w-full bg-pink-200 hover:bg-pink-300 text-pink-900 font-bold py-3 rounded-2xl transition"
            >
              {mostrarCostos
                ? "Ocultar costos reales"
                : "Editar costos de insumos"}
            </button>

            {mostrarCostos && (
              <div className="bg-pink-50 border-2 border-pink-200 rounded-2xl p-4 space-y-4">
                <h3 className="font-bold text-lg text-pink-900">
                  Tipos de papel y costos reales
                </h3>

                <div>
                  <label className="block font-semibold mb-1">
                    Papel utilizado
                  </label>

                  <select
                    value={papelSeleccionado}
                    onChange={(e) =>
                      setPapelSeleccionado(Number(e.target.value))
                    }
                    className="w-full p-3 rounded-xl border-2 border-pink-200"
                  >
                    {tiposPapel.map((papel, index) => (
                      <option key={index} value={index}>
                        {papel.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                {tiposPapel.map((papel, index) => (
                  <div
                    key={index}
                    className="border-2 border-pink-100 rounded-2xl p-4 bg-white/60"
                  >
                    <input
                      type="text"
                      value={papel.nombre}
                      onChange={(e) => {
                        const nuevos = [...tiposPapel];
                        nuevos[index].nombre = e.target.value;
                        setTiposPapel(nuevos);
                      }}
                      className="w-full p-2 rounded-xl border-2 border-pink-200 mb-1"
                    />
                    <p className="text-sm text-pink-700 mb-3">
                      Ej: Bond 75g, Fotográfico, Vegetal, Diamante
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        value={papel.precioPack}
                        onChange={(e) => {
                          const nuevos = [...tiposPapel];
                          nuevos[index].precioPack = Number(e.target.value);
                          setTiposPapel(nuevos);
                        }}
                        className="w-full p-2 rounded-xl border-2 border-pink-200"
                      />
                      <p className="text-xs text-pink-700 mt-1">
                        Ingresa el valor total que pagaste.
                      </p>

                      <input
                        type="number"
                        title="Cantidad de hojas que venían en el paquete o resma"
  value={papel.cantidadHojas}
  onChange={(e) => {
    const nuevos = [...tiposPapel];
    nuevos[index].cantidadHojas = Number(e.target.value);
    setTiposPapel(nuevos);
  }}
  className="w-full p-2 rounded-xl border-2 border-pink-200"
/>
            
                      <p className="text-xs text-pink-700 mt-1">
                        Cantidad de hojas que venían en el paquete o resma.
                      </p>
                    </div>

                    <p className="text-sm text-pink-700 mt-2">
                      Costo por hoja aprox: $
                      {Math.round(
                        papel.precioPack / papel.cantidadHojas
                      ).toLocaleString("es-CL")}
                    </p>
                  </div>
                ))}

                <button
                  onClick={() =>
                    setTiposPapel([
                      ...tiposPapel,
                      {
                        nombre: "Nuevo papel",
                        precioPack: 0,
                        cantidadHojas: 1,
                        tamanoBase: "A4",
                      },
                    ])
                  }
                  className="w-full bg-yellow-300 hover:bg-yellow-400 text-pink-900 font-bold py-3 rounded-2xl transition"
                >
                  + Agregar nuevo tipo de papel
                </button>
                <h3 className="font-bold text-lg text-pink-900">
                  Costos reales aproximados
                </h3>

                <div>
                  <label className="block font-semibold mb-1">
                    Tinta por impresión ($)
                  </label>
                  <input
                    type="number"
                    value={costoTinta}
                    onChange={(e) => setCostoTinta(Number(e.target.value))}
                    className="w-full p-3 rounded-xl border-2 border-pink-200"
                  />
                </div>

                <div>
                  
                </div>

                <div>
                  <label className="block font-semibold mb-1">
  Cartucho mantenimiento / desgaste ($)
</label>
<p className="text-sm text-pink-700 mb-2">
  Costo aproximado por impresión relacionado con limpiezas, desgaste del cabezal y maintenance cartridge.
</p>
                  <input
                    type="number"
                    value={costoMantenimiento}
                    onChange={(e) => setCostoMantenimiento(Number(e.target.value))}
                    className="w-full p-3 rounded-xl border-2 border-pink-200"
                  />
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={iva}
                onChange={() => setIva(!iva)}
                className="w-5 h-5"
              />
              <span className="font-semibold">Incluir IVA (19%)</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-pink-50 rounded-3xl p-4 md:p-8 border-2 border-pink-200">
            <h2 className="text-2xl font-bold mb-6">Resumen Cotización</h2>

            <div className="space-y-4 text-lg">
              <div className="flex justify-between">
                <span>Modo:</span>
                <strong>{modo}</strong>
              </div>

              <div className="flex justify-between">
                <span>Tamaño:</span>
                <strong>
                  {tamano === "Personalizado"
                    ? `${ancho} x ${alto} cm`
                    : tamano}
                </strong>
              </div>

              <div className="flex justify-between">
                <span>Gramaje:</span>
                <strong>{gramaje} gr</strong>
              </div>

              <div className="flex justify-between">
                <span>Tipo:</span>
                <strong>{tipo}</strong>
              </div>

              <div className="flex justify-between">
                <span>Cantidad:</span>
                <strong>{cantidad}</strong>
              </div>

              <hr />

              <div className="flex justify-between">
                <span>Costo Base:</span>
                <strong>
                  ${Math.round(costoPapel).toLocaleString("es-CL")}
                </strong>
              </div>

              <div className="flex justify-between">
                <span>Subtotal:</span>
                <strong>
                  ${Math.round(subtotal).toLocaleString("es-CL")}
                </strong>
              </div>

              <div className="flex justify-between">
                <span>Margen aplicado:</span>
                <strong>{margenReal}%</strong>
              </div>

              <div className="flex justify-between">
                <span>Descuento:</span>
                <strong>{descuento}%</strong>
              </div>

              <div className="flex justify-between">
                <span>IVA:</span>
                <strong>{iva ? "Incluido" : "Sin IVA"}</strong>
              </div>

              <hr />

              <div className="flex justify-between text-2xl md:text-3xl font-bold">
                <span>Total:</span>
                <span>
                  ${Math.round(totalFinal).toLocaleString("es-CL")}
                </span>
              </div>

              <div className="flex justify-between text-xl mt-4 text-pink-900">
                <span>Ganancia estimada:</span>
                <strong>
                  ${Math.round(gananciaReal).toLocaleString("es-CL")}
                </strong>
              </div>

              <div className="flex justify-between text-xl mt-4 text-pink-900">
                <span>Precio Unitario:</span>
                <strong>
                  ${Math.round(precioUnitario).toLocaleString("es-CL")}
                </strong>
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="mt-8 w-full bg-gradient-to-r from-pink-500 to-yellow-400 text-white py-3 md:py-4 rounded-2xl text-base md:text-lg font-bold hover:scale-105 hover:rotate-1 transition-all shadow-xl"
            >
              Imprimir / Guardar PDF
            </button>
          </div>
        </div>

        <div className="p-4 md:p-8 bg-gradient-to-r from-pink-100 to-yellow-100 border-t-4 border-pink-200">
          <h3 className="text-xl font-bold mb-4">Notas</h3>

          <ul className="space-y-2 text-pink-900">
            <li>• Valores configurables para mercado chileno</li>
            <li>• Ideal para plotter, posters y planos</li>
            <li>• Puedes modificar costos base fácilmente</li>
            <li>• Compatible con PC y celular</li>
            <li>• Funciona offline</li>
            <li>• Incluye modo universitario calibrado a precios reales de universidades chilenas</li>
            <li>• Incluye modo particular para clientes generales</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
