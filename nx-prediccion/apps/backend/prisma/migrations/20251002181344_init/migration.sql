-- CreateTable
CREATE TABLE "ADMIN" (
    "id_admin" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "apellido" TEXT NOT NULL,
    "telefono" INTEGER NOT NULL,
    "nombre_usuario" TEXT NOT NULL,
    "contraseña" TEXT NOT NULL,

    CONSTRAINT "ADMIN_pkey" PRIMARY KEY ("id_admin")
);

-- CreateTable
CREATE TABLE "PARAMETRO" (
    "id_parametro" SERIAL NOT NULL,
    "nombre_parametro" TEXT NOT NULL,
    "unidad_medida" TEXT NOT NULL,

    CONSTRAINT "PARAMETRO_pkey" PRIMARY KEY ("id_parametro")
);

-- CreateTable
CREATE TABLE "SINTOMA" (
    "id_sintoma" SERIAL NOT NULL,
    "sintoma" TEXT NOT NULL,

    CONSTRAINT "SINTOMA_pkey" PRIMARY KEY ("id_sintoma")
);

-- CreateTable
CREATE TABLE "PACIENTE" (
    "id_paciente" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "especie" TEXT NOT NULL,
    "raza" TEXT NOT NULL,
    "edad" INTEGER NOT NULL,
    "peso" TEXT NOT NULL,
    "propietario" TEXT NOT NULL,
    "contacto" TEXT NOT NULL,

    CONSTRAINT "PACIENTE_pkey" PRIMARY KEY ("id_paciente")
);

-- CreateTable
CREATE TABLE "ANALISIS" (
    "id_analisis" SERIAL NOT NULL,
    "nombre_analisis" TEXT NOT NULL,
    "id_parametro" INTEGER NOT NULL,
    "id_sintoma" INTEGER NOT NULL,
    "id_paciente" INTEGER NOT NULL,

    CONSTRAINT "ANALISIS_pkey" PRIMARY KEY ("id_analisis")
);

-- CreateTable
CREATE TABLE "RESULTADO" (
    "id_resultado" SERIAL NOT NULL,
    "diagnostico" TEXT NOT NULL,
    "observaciones" TEXT,
    "fecha_resultado" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_analisis" INTEGER NOT NULL,

    CONSTRAINT "RESULTADO_pkey" PRIMARY KEY ("id_resultado")
);

-- CreateIndex
CREATE UNIQUE INDEX "ADMIN_nombre_usuario_key" ON "ADMIN"("nombre_usuario");

-- AddForeignKey
ALTER TABLE "ANALISIS" ADD CONSTRAINT "ANALISIS_id_parametro_fkey" FOREIGN KEY ("id_parametro") REFERENCES "PARAMETRO"("id_parametro") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ANALISIS" ADD CONSTRAINT "ANALISIS_id_sintoma_fkey" FOREIGN KEY ("id_sintoma") REFERENCES "SINTOMA"("id_sintoma") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ANALISIS" ADD CONSTRAINT "ANALISIS_id_paciente_fkey" FOREIGN KEY ("id_paciente") REFERENCES "PACIENTE"("id_paciente") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RESULTADO" ADD CONSTRAINT "RESULTADO_id_analisis_fkey" FOREIGN KEY ("id_analisis") REFERENCES "ANALISIS"("id_analisis") ON DELETE RESTRICT ON UPDATE CASCADE;
