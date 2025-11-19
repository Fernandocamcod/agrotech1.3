// Base de datos local de enfermedades y soluciones
class PlantDatabase {
    constructor() {
        this.diseases = this.initializeDiseases();
        this.solutions = this.initializeSolutions();
        this.diagnosisHistory = this.getStoredHistory();
    }

    initializeDiseases() {
        return {
            // Problemas en Hojas
            "leaf_fungal": {
                id: "leaf_fungal",
                name: "Manchas Fúngicas en Hojas",
                type: "leaves",
                description: "Infección por hongos que causa manchas circulares en las hojas. Común en condiciones de humedad alta.",
                symptoms: [
                    "Manchas circulares marrones o negras",
                    "Amarillamiento alrededor de las manchas",
                    "Caída prematura de hojas",
                    "Mohos visibles en el envés"
                ],
                causes: [
                    "Exceso de humedad",
                    "Mala circulación de aire",
                    "Riego por aspersión",
                    "Temperaturas frescas con humedad"
                ],
                severity: "warning",
                treatment_steps: [
                    "Podar las hojas afectadas",
                    "Aplicar fungicida orgánico (bicarbonato de sodio)",
                    "Mejorar la circulación de aire",
                    "Evitar mojar las hojas al regar",
                    "Aplicar cada 7-10 días hasta controlar"
                ],
                prevention: [
                    "Riego en la base de la planta",
                    "Espaciamiento adecuado entre plantas",
                    "Poda regular para ventilación",
                    "Limpieza de hojas caídas"
                ],
                affected_plants: ["tomato", "pepper", "rose", "general"],
                confidence: 0.85
            },

            "leaf_wilt": {
                id: "leaf_wilt",
                name: "Marchitamiento por Riego Inadecuado",
                type: "leaves",
                description: "Las hojas se marchitan debido a problemas de riego - puede ser por exceso o falta de agua.",
                symptoms: [
                    "Hojas caídas y mustias",
                    "Bordes de hojas secos y crujientes",
                    "Amarillamiento general",
                    "Crecimiento lento"
                ],
                causes: [
                    "Riego insuficiente",
                    "Riego excesivo",
                    "Drenaje pobre",
                    "Raíces podridas"
                ],
                severity: "info",
                treatment_steps: [
                    "Revisar humedad del suelo con el dedo",
                    "Ajustar frecuencia de riego según necesidades",
                    "Mejorar drenaje del suelo",
                    "Podar raíces afectadas si es necesario"
                ],
                prevention: [
                    "Establecer programa de riego consistente",
                    "Usar suelo con buen drenaje",
                    "Macetas con agujeros de drenaje",
                    "Monitorear condiciones climáticas"
                ],
                affected_plants: ["general", "tomato", "pepper", "lettuce"],
                confidence: 0.78
            },

            "nutrient_deficiency": {
                id: "nutrient_deficiency",
                name: "Deficiencia de Nutrientes",
                type: "leaves",
                description: "Falta de nutrientes esenciales que afecta el crecimiento y color de las hojas.",
                symptoms: [
                    "Amarillamiento entre venas",
                    "Hojas pálidas o descoloridas",
                    "Crecimiento atrofiado",
                    "Hojas más pequeñas de lo normal"
                ],
                causes: [
                    "Suelo pobre en nutrientes",
                    "pH inadecuado",
                    "Falta de fertilización",
                    "Competencia con otras plantas"
                ],
                severity: "info",
                treatment_steps: [
                    "Aplicar fertilizante balanceado",
                    "Verificar y ajustar pH del suelo",
                    "Añadir compost o materia orgánica",
                    "Fertilizar regularmente en temporada de crecimiento"
                ],
                prevention: [
                    "Fertilización programada",
                    "Análisis de suelo anual",
                    "Rotación de cultivos",
                    "Uso de abonos orgánicos"
                ],
                affected_plants: ["general", "tomato", "pepper", "lettuce"],
                confidence: 0.72
            },

            // Problemas en Tallos
            "stem_rot": {
                id: "stem_rot",
                name: "Podredumbre del Tallo",
                type: "stem",
                description: "Infección bacteriana o fúngica que afecta la base del tallo, común en condiciones húmedas.",
                symptoms: [
                    "Tallo blando y acuoso en la base",
                    "Coloración oscura o negra",
                    "Olor desagradable",
                    "Planta que se cae fácilmente"
                ],
                causes: [
                    "Exceso de riego",
                    "Suelo mal drenado",
                    "Daños mecánicos en el tallo",
                    "Temperaturas frías"
                ],
                severity: "critical",
                treatment_steps: [
                    "Reducir riego inmediatamente",
                    "Aplicar fungicida específico",
                    "Podar partes afectadas si es posible",
                    "Trasplantar a suelo fresco y bien drenado"
                ],
                prevention: [
                    "Riego moderado",
                    "Buen drenaje del suelo",
                    "Evitar dañar el tallo",
                    "Espaciamiento adecuado"
                ],
                affected_plants: ["tomato", "pepper", "rose"],
                confidence: 0.90
            },

            // Problemas en Frutos
            "fruit_rot": {
                id: "fruit_rot",
                name: "Podredumbre del Fruto",
                type: "fruits",
                description: "Enfermedad que afecta los frutos, causando manchas y descomposición.",
                symptoms: [
                    "Manchas acuosas en frutos",
                    "Ablandamiento y descomposición",
                    "Mohos blancos o grises",
                    "Caída prematura de frutos"
                ],
                causes: [
                    "Humedad excesiva",
                    "Daños por insectos",
                    "Contacto con suelo húmedo",
                    "Falta de calcio"
                ],
                severity: "warning",
                treatment_steps: [
                    "Eliminar frutos afectados",
                    "Aplicar calcio al suelo",
                    "Usar fungicida preventivo",
                    "Mejorar circulación de aire"
                ],
                prevention: [
                    "Evitar riego por aspersión",
                    "Usar mantillo para separar frutos del suelo",
                    "Cosechar en tiempo seco",
                    "Controlar plagas regularmente"
                ],
                affected_plants: ["tomato", "pepper"],
                confidence: 0.78
            },

            "blossom_end_rot": {
                id: "blossom_end_rot",
                name: "Podredumbre apical del Fruto",
                type: "fruits",
                description: "Problema fisiológico causado por deficiencia de calcio en los frutos.",
                symptoms: [
                    "Manchas oscuras en el extremo del fruto",
                    "Áreas hundidas y secas",
                    "Frutos deformados",
                    "Pérdida de calidad comercial"
                ],
                causes: [
                    "Deficiencia de calcio",
                    "Riego irregular",
                    "Suelo con pH bajo",
                    "Crecimiento muy rápido"
                ],
                severity: "warning",
                treatment_steps: [
                    "Aplicar nitrato de calcio",
                    "Mantener riego consistente",
                    "Ajustar pH del suelo a 6.5-6.8",
                    "Usar mantillo para conservar humedad"
                ],
                prevention: [
                    "Riego regular y consistente",
                    "Análisis de suelo antes de plantar",
                    "Aplicación preventiva de calcio",
                    "Evitar exceso de nitrógeno"
                ],
                affected_plants: ["tomato", "pepper"],
                confidence: 0.82
            },

            // Problemas en Raíces
            "root_rot": {
                id: "root_rot",
                name: "Podredumbre Radical",
                type: "roots",
                description: "Enfermedad que afecta las raíces, impidiendo la absorción de agua y nutrientes.",
                symptoms: [
                    "Raíces oscuras y blandas",
                    "Olor a podrido",
                    "Marchitamiento a pesar de riego",
                    "Crecimiento detenido"
                ],
                causes: [
                    "Exceso de riego",
                    "Drenaje insuficiente",
                    "Suelo compactado",
                    "Hongos del suelo"
                ],
                severity: "critical",
                treatment_steps: [
                    "Suspender riego temporalmente",
                    "Mejorar drenaje del suelo",
                    "Aplicar fungicida radical",
                    "Trasplantar si es necesario"
                ],
                prevention: [
                    "Riego solo cuando sea necesario",
                    "Suelo bien drenado",
                    "Macetas con agujeros de drenaje",
                    "Evitar compactación del suelo"
                ],
                affected_plants: ["general", "tomato", "pepper", "rose"],
                confidence: 0.88
            }
        };
    }

    initializeSolutions() {
        return {
            "fungal_treatment": {
                id: "fungal_treatment",
                name: "Tratamiento Antifúngico Natural",
                description: "Solución casera para combatir hongos en plantas",
                steps: [
                    "Mezclar 1 litro de agua con 2 cucharadas de bicarbonato de sodio",
                    "Añadir 1 cucharadita de jabón neutro como adherente",
                    "Agitar bien y verter en pulverizador",
                    "Aplicar en horas frescas (mañana o tarde)",
                    "Repetir cada 7-10 días hasta controlar el problema"
                ],
                ingredients: ["Bicarbonato de sodio", "Jabón neutro", "Agua"],
                effectiveness: "high",
                cost: "low"
            },

            "nutrient_boost": {
                id: "nutrient_boost",
                name: "Fertilizante Orgánico Casero",
                description: "Mezcla nutritiva para plantas con deficiencias",
                steps: [
                    "Preparar té de compost: 1 parte compost por 5 partes agua",
                    "Dejar reposar 3-5 días removiendo ocasionalmente",
                    "Colar y diluir 1:10 con agua para riego",
                    "Aplicar cada 2 semanas durante temporada de crecimiento",
                    "Complementar con harina de huesos para fósforo"
                ],
                ingredients: ["Compost", "Agua", "Harina de huesos (opcional)"],
                effectiveness: "medium",
                cost: "low"
            },

            "root_recovery": {
                id: "root_recovery",
                name: "Recuperación de Sistema Radical",
                description: "Tratamiento para raíces afectadas por exceso de agua",
                steps: [
                    "Suspender riego hasta que suelo esté seco al tacto",
                    "Mezclar perlita o arena para mejorar drenaje",
                    "Aplicar enraizante natural (lenteja de agua o canela)",
                    "Trasplantar a suelo fresco si es necesario",
                    "Reanudar riego moderado cuando aparezcan nuevas raíces"
                ],
                ingredients: ["Perlita", "Canela en polvo", "Suelo fresco"],
                effectiveness: "high",
                cost: "low"
            }
        };
    }

    // Métodos para acceder a los datos
    getDiseasesByType(problemType, plantType = "general") {
        return Object.values(this.diseases).filter(disease => 
            disease.type === problemType && 
            disease.affected_plants.includes(plantType)
        );
    }

    getDiseaseById(diseaseId) {
        return this.diseases[diseaseId];
    }

    getAllDiseases() {
        return Object.values(this.diseases);
    }

    getSolutionById(solutionId) {
        return this.solutions[solutionId];
    }

    // Simulación de análisis de imagen basado en patrones
    analyzeImagePattern(imageData, plantType, problemType) {
        // En una implementación real, aquí iría el modelo de ML
        // Por ahora simulamos basado en el tipo de problema
        
        const possibleDiseases = this.getDiseasesByType(problemType, plantType);
        
        if (possibleDiseases.length === 0) {
            return this.getHealthyDiagnosis();
        }

        // Simular diagnóstico aleatorio pero realista
        const randomIndex = Math.floor(Math.random() * possibleDiseases.length);
        const diagnosedDisease = possibleDiseases[randomIndex];
        
        // Ajustar confianza basada en "simulación de análisis"
        const baseConfidence = diagnosedDisease.confidence;
        const adjustedConfidence = baseConfidence + (Math.random() * 0.2 - 0.1); // ±10%
        
        return {
            diagnosis: "disease_detected",
            confidence: Math.min(0.95, Math.max(0.6, adjustedConfidence)),
            primary_disease: diagnosedDisease.id,
            possible_diseases: possibleDiseases.map(d => ({
                id: d.id,
                name: d.name,
                confidence: d.confidence
            })),
            timestamp: new Date().toISOString()
        };
    }

    getHealthyDiagnosis() {
        return {
            diagnosis: "healthy",
            confidence: 0.85,
            message: "No se detectaron problemas significativos en tu planta",
            recommendations: [
                "Continúa con el cuidado actual",
                "Mantén monitoreo regular",
                "Aplica prevención básica"
            ]
        };
    }

    // Almacenamiento local para historial
    saveToHistory(diagnosisData) {
        const history = this.getStoredHistory();
        history.unshift({
            id: Date.now(),
            ...diagnosisData,
            date: new Date().toLocaleString()
        });
        
        // Mantener solo los últimos 50 diagnósticos
        if (history.length > 50) {
            history.pop();
        }
        
        localStorage.setItem('plantDiagnosisHistory', JSON.stringify(history));
        this.diagnosisHistory = history;
    }

    getStoredHistory() {
        const stored = localStorage.getItem('plantDiagnosisHistory');
        return stored ? JSON.parse(stored) : [];
    }

    getDiagnosisHistory() {
        return this.diagnosisHistory;
    }
}