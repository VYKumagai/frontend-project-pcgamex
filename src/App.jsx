import { useState } from 'react';
import './App.css';

function App() {
    // Estados para la configuración
    const [architecture, setArchitecture] = useState('');
    const [cpuGeneration, setCpuGeneration] = useState('');
    const [selectedCpu, setSelectedCpu] = useState(null);

    // Estados para cada componente con solo 2 opciones
    const [selectedMotherboard, setSelectedMotherboard] = useState(null);
    const [selectedRam, setSelectedRam] = useState(null);
    const [selectedGpu, setSelectedGpu] = useState(null);
    const [selectedStorage, setSelectedStorage] = useState(null);
    const [selectedPsu, setSelectedPsu] = useState(null);
    const [selectedCooling, setSelectedCooling] = useState(null);
    const [selectedCase, setSelectedCase] = useState(null);

    // Opciones de arquitectura
    const architectures = {
        amd: {
            name: 'AMD',
            generations: ['AM4', 'AM5'],
        },
        intel: {
            name: 'Intel',
            generations: ['LGA1700', 'LGA1200'],
        }
    };

    // Procesadores disponibles (solo 2 opciones por generación)
    const cpus = {
        amd: {
            'AM4': [
                { id: 'amd1', name: 'AMD Ryzen 5 5600X', gen: 'AM4', price: 200, tier: 'Básico' },
                { id: 'amd2', name: 'AMD Ryzen 7 5800X3D', gen: 'AM4', price: 350, tier: 'Gaming' }
            ],
            'AM5': [
                { id: 'amd3', name: 'AMD Ryzen 5 7600X', gen: 'AM5', price: 250, tier: 'Básico' },
                { id: 'amd4', name: 'AMD Ryzen 7 7800X3D', gen: 'AM5', price: 450, tier: 'Gaming' }
            ]
        },
        intel: {
            'LGA1700': [
                { id: 'intel1', name: 'Intel Core i5-13400F', gen: 'LGA1700', price: 220, tier: 'Básico' },
                { id: 'intel2', name: 'Intel Core i7-13700K', gen: 'LGA1700', price: 420, tier: 'Gaming' }
            ],
            'LGA1200': [
                { id: 'intel3', name: 'Intel Core i5-11400F', gen: 'LGA1200', price: 180, tier: 'Básico' },
                { id: 'intel4', name: 'Intel Core i9-11900K', gen: 'LGA1200', price: 380, tier: 'Gaming' }
            ]
        }
    };

    // Opciones de Placa Madre (solo 2 opciones)
    const motherboards = [
        { id: 'mb1', name: 'Placa Base Básica', type: 'Básica', price: 100, features: ['Funcional', 'Sin RGB'] },
        { id: 'mb2', name: 'Placa Base Gaming RGB', type: 'Gaming', price: 200, features: ['RGB', 'Mejor VRM', 'WiFi'] }
    ];

    // Opciones de RAM (solo 2 opciones)
    const ramOptions = [
        { id: 'ram1', name: 'RAM 16GB DDR4 Normal', type: 'Normal', price: 60, speed: '3200MHz' },
        { id: 'ram2', name: 'RAM 32GB DDR4 RGB', type: 'RGB', price: 120, speed: '3600MHz' }
    ];

    // Opciones de GPU (solo 2 opciones)
    const gpuOptions = [
        { id: 'gpu1', name: 'GPU Básica (RTX 3060)', type: 'Básica', price: 350, vram: '12GB' },
        { id: 'gpu2', name: 'GPU Gaming (RTX 4070)', type: 'Gaming', price: 650, vram: '12GB' }
    ];

    // Opciones de Almacenamiento (solo 2 opciones)
    const storageOptions = [
        { id: 'ssd1', name: 'SSD 1TB NVMe Normal', type: 'Normal', price: 80, speed: '3500MB/s' },
        { id: 'ssd2', name: 'SSD 2TB NVMe Gaming', type: 'Gaming', price: 150, speed: '7000MB/s' }
    ];

    // Opciones de Fuente de Poder (solo 2 opciones)
    const psuOptions = [
        { id: 'psu1', name: 'Fuente 750W Certificada', type: 'Certificada', price: 90, certification: '80+ Bronze' },
        { id: 'psu2', name: 'Fuente 850W Modular RGB', type: 'Modular RGB', price: 150, certification: '80+ Gold' }
    ];

    // Opciones de Enfriamiento (solo 2 opciones)
    const coolingOptions = [
        { id: 'cool1', name: 'Enfriamiento Stock', type: 'Stock', price: 0, description: 'Incluido con CPU' },
        { id: 'cool2', name: 'Enfriamiento Líquido RGB', type: 'Líquido', price: 120, description: '240mm RGB' }
    ];

    // Opciones de Gabinete (solo 2 opciones)
    const caseOptions = [
        { id: 'case1', name: 'Gabinete Básico', type: 'Básico', price: 70, features: ['1 ventilador'] },
        { id: 'case2', name: 'Gabinete Gaming RGB', type: 'Gaming', price: 150, features: ['4 RGB Fans', 'Vidrio Templado'] }
    ];

    // Calcular precio total
    const totalPrice =
        (selectedCpu?.price || 0) +
        (selectedMotherboard?.price || 0) +
        (selectedRam?.price || 0) +
        (selectedGpu?.price || 0) +
        (selectedStorage?.price || 0) +
        (selectedPsu?.price || 0) +
        (selectedCooling?.price || 0) +
        (selectedCase?.price || 0);

    // Resetear todo
    const resetBuild = () => {
        setArchitecture('');
        setCpuGeneration('');
        setSelectedCpu(null);
        setSelectedMotherboard(null);
        setSelectedRam(null);
        setSelectedGpu(null);
        setSelectedStorage(null);
        setSelectedPsu(null);
        setSelectedCooling(null);
        setSelectedCase(null);
    };

    return (
        <div className="main-container">
            <h1>Configurador de PC Gamer</h1>

            <div className="configurator">
                {/* Paso 1: Seleccionar arquitectura */}
                {!architecture && (
                    <div className="config-section">
                        <h2>1. ¿Qué arquitectura prefieres?</h2>
                        <div className="architecture-buttons">
                            <button
                                className="arch-btn amd"
                                onClick={() => setArchitecture('amd')}
                            >
                                <div className="arch-icon">⚡</div>
                                <div className="arch-name">AMD</div>
                                <div className="arch-desc">Para gaming y multitarea</div>
                            </button>

                            <button
                                className="arch-btn intel"
                                onClick={() => setArchitecture('intel')}
                            >
                                <div className="arch-icon">🔷</div>
                                <div className="arch-name">Intel</div>
                                <div className="arch-desc">Rendimiento puro en juegos</div>
                            </button>
                        </div>
                    </div>
                )}

                {/* Paso 2: Seleccionar generación */}
                {architecture && !cpuGeneration && (
                    <div className="config-section">
                        <h2>2. Selecciona la generación</h2>
                        <div className="generation-buttons">
                            {architectures[architecture].generations.map(gen => (
                                <button
                                    key={gen}
                                    className="gen-btn"
                                    onClick={() => setCpuGeneration(gen)}
                                >
                                    <div className="gen-name">{gen}</div>
                                    <div className="gen-desc">
                                        {gen === 'AM4' ? 'Compatibilidad amplia' :
                                            gen === 'AM5' ? 'Lo más nuevo' :
                                                gen === 'LGA1700' ? 'Última gen Intel' :
                                                    'Gen anterior'}
                                    </div>
                                </button>
                            ))}
                        </div>
                        <button className="back-btn" onClick={() => setArchitecture('')}>
                            ← Volver atrás
                        </button>
                    </div>
                )}

                {/* Paso 3: Seleccionar Procesador */}
                {cpuGeneration && !selectedCpu && (
                    <div className="config-section">
                        <h2>3. ¿Qué procesador quieres?</h2>
                        <p className="step-info">Socket: {cpuGeneration}</p>
                        <div className="options-grid">
                            {cpus[architecture][cpuGeneration].map(cpu => (
                                <div
                                    key={cpu.id}
                                    className={`option-card ${selectedCpu?.id === cpu.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedCpu(cpu)}
                                >
                                    <div className="option-header">
                                        <h3>{cpu.name}</h3>
                                        <span className="option-tier">{cpu.tier}</span>
                                    </div>
                                    <p className="option-price">${cpu.price}</p>
                                    <div className="option-features">
                                        <span>✓ Socket {cpu.gen}</span>
                                        <span>✓ {cpu.tier === 'Gaming' ? 'Alto rendimiento' : 'Rendimiento equilibrado'}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="back-btn" onClick={() => setCpuGeneration('')}>
                            ← Volver atrás
                        </button>
                    </div>
                )}

                {/* Paso 4: Placa Madre */}
                {selectedCpu && !selectedMotherboard && (
                    <div className="config-section">
                        <h2>4. ¿Qué tipo de placa madre?</h2>
                        <div className="options-grid">
                            {motherboards.map(mb => (
                                <div
                                    key={mb.id}
                                    className={`option-card ${selectedMotherboard?.id === mb.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedMotherboard(mb)}
                                >
                                    <div className="option-header">
                                        <h3>{mb.name}</h3>
                                        <span className="option-tier">{mb.type}</span>
                                    </div>
                                    <p className="option-price">${mb.price}</p>
                                    <div className="option-features">
                                        {mb.features.map((feature, idx) => (
                                            <span key={idx}>✓ {feature}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="back-btn" onClick={() => setSelectedCpu(null)}>
                            ← Volver atrás
                        </button>
                    </div>
                )}

                {/* Paso 5: Memoria RAM */}
                {selectedMotherboard && !selectedRam && (
                    <div className="config-section">
                        <h2>5. ¿Qué tipo de memoria RAM?</h2>
                        <div className="options-grid">
                            {ramOptions.map(ram => (
                                <div
                                    key={ram.id}
                                    className={`option-card ${selectedRam?.id === ram.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedRam(ram)}
                                >
                                    <div className="option-header">
                                        <h3>{ram.name}</h3>
                                        <span className="option-tier">{ram.type}</span>
                                    </div>
                                    <p className="option-price">${ram.price}</p>
                                    <div className="option-features">
                                        <span>✓ {ram.speed}</span>
                                        <span>✓ {ram.type === 'RGB' ? 'Iluminación RGB' : 'Sin luces'}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="back-btn" onClick={() => setSelectedMotherboard(null)}>
                            ← Volver atrás
                        </button>
                    </div>
                )}

                {/* Paso 6: Tarjeta Gráfica */}
                {selectedRam && !selectedGpu && (
                    <div className="config-section">
                        <h2>6. ¿Qué tarjeta gráfica?</h2>
                        <div className="options-grid">
                            {gpuOptions.map(gpu => (
                                <div
                                    key={gpu.id}
                                    className={`option-card ${selectedGpu?.id === gpu.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedGpu(gpu)}
                                >
                                    <div className="option-header">
                                        <h3>{gpu.name}</h3>
                                        <span className="option-tier">{gpu.type}</span>
                                    </div>
                                    <p className="option-price">${gpu.price}</p>
                                    <div className="option-features">
                                        <span>✓ VRAM: {gpu.vram}</span>
                                        <span>✓ {gpu.type === 'Gaming' ? 'Ray Tracing' : 'Rendimiento base'}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="back-btn" onClick={() => setSelectedRam(null)}>
                            ← Volver atrás
                        </button>
                    </div>
                )}

                {/* Paso 7: Almacenamiento */}
                {selectedGpu && !selectedStorage && (
                    <div className="config-section">
                        <h2>7. ¿Qué tipo de almacenamiento?</h2>
                        <div className="options-grid">
                            {storageOptions.map(ssd => (
                                <div
                                    key={ssd.id}
                                    className={`option-card ${selectedStorage?.id === ssd.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedStorage(ssd)}
                                >
                                    <div className="option-header">
                                        <h3>{ssd.name}</h3>
                                        <span className="option-tier">{ssd.type}</span>
                                    </div>
                                    <p className="option-price">${ssd.price}</p>
                                    <div className="option-features">
                                        <span>✓ Velocidad: {ssd.speed}</span>
                                        <span>✓ {ssd.type === 'Gaming' ? 'Máxima velocidad' : 'Velocidad estándar'}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="back-btn" onClick={() => setSelectedGpu(null)}>
                            ← Volver atrás
                        </button>
                    </div>
                )}

                {/* Paso 8: Fuente de Poder */}
                {selectedStorage && !selectedPsu && (
                    <div className="config-section">
                        <h2>8. ¿Qué fuente de poder?</h2>
                        <div className="options-grid">
                            {psuOptions.map(psu => (
                                <div
                                    key={psu.id}
                                    className={`option-card ${selectedPsu?.id === psu.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedPsu(psu)}
                                >
                                    <div className="option-header">
                                        <h3>{psu.name}</h3>
                                        <span className="option-tier">{psu.type}</span>
                                    </div>
                                    <p className="option-price">${psu.price}</p>
                                    <div className="option-features">
                                        <span>✓ Certificación: {psu.certification}</span>
                                        <span>✓ {psu.type.includes('RGB') ? 'Cables RGB' : 'Cables normales'}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="back-btn" onClick={() => setSelectedStorage(null)}>
                            ← Volver atrás
                        </button>
                    </div>
                )}

                {/* Paso 9: Enfriamiento */}
                {selectedPsu && !selectedCooling && (
                    <div className="config-section">
                        <h2>9. ¿Qué tipo de enfriamiento?</h2>
                        <div className="options-grid">
                            {coolingOptions.map(cool => (
                                <div
                                    key={cool.id}
                                    className={`option-card ${selectedCooling?.id === cool.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedCooling(cool)}
                                >
                                    <div className="option-header">
                                        <h3>{cool.name}</h3>
                                        <span className="option-tier">{cool.type}</span>
                                    </div>
                                    <p className="option-price">${cool.price > 0 ? `$${cool.price}` : 'Gratis'}</p>
                                    <div className="option-features">
                                        <span>✓ {cool.description}</span>
                                        <span>✓ {cool.type === 'Líquido' ? 'Refrigeración avanzada' : 'Refrigeración básica'}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="back-btn" onClick={() => setSelectedPsu(null)}>
                            ← Volver atrás
                        </button>
                    </div>
                )}

                {/* Paso 10: Gabinete */}
                {selectedCooling && !selectedCase && (
                    <div className="config-section">
                        <h2>10. ¿Qué gabinete prefieres?</h2>
                        <div className="options-grid">
                            {caseOptions.map(caseOption => (
                                <div
                                    key={caseOption.id}
                                    className={`option-card ${selectedCase?.id === caseOption.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedCase(caseOption)}
                                >
                                    <div className="option-header">
                                        <h3>{caseOption.name}</h3>
                                        <span className="option-tier">{caseOption.type}</span>
                                    </div>
                                    <p className="option-price">${caseOption.price}</p>
                                    <div className="option-features">
                                        {caseOption.features.map((feature, idx) => (
                                            <span key={idx}>✓ {feature}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="back-btn" onClick={() => setSelectedCooling(null)}>
                            ← Volver atrás
                        </button>
                    </div>
                )}

                {/* Resumen Final */}
                {selectedCase && (
                    <div className="config-section summary">
                        <h2>🎉 ¡Tu PC está lista!</h2>

                        <div className="build-summary">
                            <h3>Resumen de tu configuración:</h3>

                            <div className="component-list">
                                <div className="component-item">
                                    <span>Procesador:</span>
                                    <span>{selectedCpu.name} - ${selectedCpu.price}</span>
                                </div>

                                <div className="component-item">
                                    <span>Placa Madre:</span>
                                    <span>{selectedMotherboard.name} - ${selectedMotherboard.price}</span>
                                </div>

                                <div className="component-item">
                                    <span>Memoria RAM:</span>
                                    <span>{selectedRam.name} - ${selectedRam.price}</span>
                                </div>

                                <div className="component-item">
                                    <span>Tarjeta Gráfica:</span>
                                    <span>{selectedGpu.name} - ${selectedGpu.price}</span>
                                </div>

                                <div className="component-item">
                                    <span>Almacenamiento:</span>
                                    <span>{selectedStorage.name} - ${selectedStorage.price}</span>
                                </div>

                                <div className="component-item">
                                    <span>Fuente de Poder:</span>
                                    <span>{selectedPsu.name} - ${selectedPsu.price}</span>
                                </div>

                                <div className="component-item">
                                    <span>Enfriamiento:</span>
                                    <span>{selectedCooling.name} - ${selectedCooling.price}</span>
                                </div>

                                <div className="component-item">
                                    <span>Gabinete:</span>
                                    <span>{selectedCase.name} - ${selectedCase.price}</span>
                                </div>
                            </div>

                            <div className="total-section">
                                <div className="total-price">
                                    <h3>Total: ${totalPrice}</h3>
                                    <p className="total-desc">
                                        {totalPrice > 1500 ? 'PC Gamer Premium' :
                                            totalPrice > 1000 ? 'PC Gamer Intermedia' :
                                                'PC Gamer de Entrada'}
                                    </p>
                                </div>
                            </div>

                            <div className="action-buttons">
                                <button className="build-btn" onClick={resetBuild}>
                                    🔄 Crear otra PC
                                </button>
                                <button className="download-btn">
                                    📄 Descargar especificaciones
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;