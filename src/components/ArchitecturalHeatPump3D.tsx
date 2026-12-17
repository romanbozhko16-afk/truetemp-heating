import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export type ThermalMode = 'heat' | 'cool'
export type CameraPreset = 'exterior' | 'cutaway' | 'copper' | 'airflow'

interface ArchitecturalHeatPump3DProps {
  mode: ThermalMode
  targetTemp: number
  preset: CameraPreset
}

interface CalloutDef {
  id: string
  label: string
  sublabel: string
  visibleIn: CameraPreset[]
}

const CALLOUT_DEFS: CalloutDef[] = [
  {
    id: 'impeller',
    label: '5-Blade Whisper Impeller',
    sublabel: 'Aerodynamic swept carbon-satin rotor',
    visibleIn: ['cutaway', 'airflow'],
  },
  {
    id: 'coil',
    label: '44-Fin Copper Exchanger',
    sublabel: 'Multi-row U-bend thermal matrix',
    visibleIn: ['cutaway', 'copper'],
  },
  {
    id: 'compressor',
    label: 'Inverter Scroll Compressor',
    sublabel: 'Variable-speed modulating core',
    visibleIn: ['cutaway', 'copper'],
  },
  {
    id: 'manifold',
    label: 'Brazed Copper Manifold',
    sublabel: 'Machined brass flare service valves',
    visibleIn: ['copper'],
  },
]

/**
 * Generates high-resolution procedural brushed metal roughness & bump maps
 * so metallic surfaces catch realistic anisotropic studio highlights.
 */
function createBrushedMetalTextures() {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#888888'
  ctx.fillRect(0, 0, size, size)

  for (let i = 0; i < 4800; i++) {
    const y = Math.random() * size
    const x = Math.random() * size
    const len = 30 + Math.random() * 160
    const shade = Math.floor(108 + Math.random() * 58)
    ctx.strokeStyle = `rgba(${shade},${shade},${shade},0.22)`
    ctx.lineWidth = 0.7 + Math.random() * 0.9
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + len, y)
    ctx.stroke()
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(2, 2)
  return tex
}

/**
 * Builds a custom high-contrast automotive/product-photography studio HDRI environment
 * using softbox light strips for crisp specular reflections along beveled metal edges.
 */
function createStudioEnvironment(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer)
  pmrem.compileEquirectangularShader()

  const envScene = new THREE.Scene()
  envScene.background = new THREE.Color(0x090a0c)

  // Overhead long linear softbox
  const topBox = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 3.2),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.5, 2.42, 2.32) })
  )
  topBox.position.set(0, 6.5, 1)
  topBox.rotation.x = Math.PI / 2
  envScene.add(topBox)

  // Left warm champagne key strip
  const leftStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(2.5, 9),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.6, 1.28) })
  )
  leftStrip.position.set(-7.5, 1.5, 3)
  leftStrip.lookAt(0, 0, 0)
  envScene.add(leftStrip)

  // Right cool glacial rim strip
  const rightStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 9),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 1.6, 2.0) })
  )
  rightStrip.position.set(7.5, 2, -2)
  rightStrip.lookAt(0, 0, 0)
  envScene.add(rightStrip)

  // Subtle rear architectural bounce so rotating 360° behind the unit looks lit like a real studio
  const rearStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(11, 2.8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.28, 1.25) })
  )
  rearStrip.position.set(0, 3.2, -7.2)
  rearStrip.lookAt(0, 0, 0)
  envScene.add(rearStrip)

  const envRT = pmrem.fromScene(envScene, 0.035)
  pmrem.dispose()
  return envRT
}

function createRoundedRectShape(w: number, h: number, r: number) {
  const shape = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  shape.moveTo(x + r, y)
  shape.lineTo(x + w - r, y)
  shape.quadraticCurveTo(x + w, y, x + w, y + r)
  shape.lineTo(x + w, y + h - r)
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  shape.lineTo(x + r, y + h)
  shape.quadraticCurveTo(x, y + h, x, y + h - r)
  shape.lineTo(x, y + r)
  shape.quadraticCurveTo(x, y, x + r, y)
  return shape
}

function drawSpacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  spacing: number
) {
  let cursor = x
  for (const ch of text) {
    ctx.fillText(ch, cursor, y)
    cursor += ctx.measureText(ch).width + spacing
  }
}

function drawChassisOLED(
  ctx: CanvasRenderingContext2D,
  mode: ThermalMode,
  temp: number
) {
  const w = ctx.canvas.width
  const h = ctx.canvas.height
  ctx.clearRect(0, 0, w, h)

  ctx.fillStyle = '#07080a'
  ctx.fillRect(0, 0, w, h)

  ctx.strokeStyle = 'rgba(255,255,255,0.14)'
  ctx.lineWidth = 4
  ctx.strokeRect(4, 4, w - 8, h - 8)

  const accent = mode === 'heat' ? '#d99058' : '#8ecae6'

  ctx.fillStyle = 'rgba(255,255,255,0.45)'
  ctx.font = '600 19px "Inter", system-ui, sans-serif'
  ctx.fillText('TRUETEMP // INVERTER', 28, 42)

  ctx.fillStyle = accent
  ctx.beginPath()
  ctx.arc(34, 78, 6, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = accent
  ctx.font = '600 22px "Inter", system-ui, sans-serif'
  ctx.fillText(mode === 'heat' ? 'RADIANT HEAT' : 'PRECISION COOL', 52, 86)

  ctx.fillStyle = '#f8f7f4'
  ctx.font = '500 84px "Inter", system-ui, sans-serif'
  ctx.textAlign = 'right'
  ctx.fillText(`${temp}°`, w - 28, 92)
  ctx.textAlign = 'left'

  const barY = h - 26
  ctx.fillStyle = 'rgba(255,255,255,0.1)'
  ctx.fillRect(28, barY, w - 56, 6)
  const load = Math.min(1, 0.35 + Math.abs(temp - 69) * 0.08)
  ctx.fillStyle = accent
  ctx.fillRect(28, barY, (w - 56) * load, 6)
}

export function ArchitecturalHeatPump3D({
  mode,
  targetTemp,
  preset,
}: ArchitecturalHeatPump3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef({ mode, targetTemp, preset })
  const oledRef = useRef<{
    ctx: CanvasRenderingContext2D
    texture: THREE.CanvasTexture
  } | null>(null)

  const calloutElRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const resetOrbitRef = useRef<(() => void) | null>(null)
  const [hasUserRotated, setHasUserRotated] = useState(false)

  useEffect(() => {
    stateRef.current = { mode, targetTemp, preset }
    setHasUserRotated(false)
    if (oledRef.current) {
      drawChassisOLED(oledRef.current.ctx, mode, targetTemp)
      oledRef.current.texture.needsUpdate = true
    }
  }, [mode, targetTemp, preset])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let disposed = false
    const width = container.clientWidth || 760
    const height = container.clientHeight || 620

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(31, width / height, 0.1, 100)
    camera.position.set(1.6, 0.55, 6.4)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(renderer.domElement)

    const envRT = createStudioEnvironment(renderer)
    scene.environment = envRT.texture

    // Physical Studio Lighting
    const keyLight = new THREE.DirectionalLight(0xfff5e8, 2.35)
    keyLight.position.set(5, 7, 5)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.camera.near = 1
    keyLight.shadow.camera.far = 20
    keyLight.shadow.camera.left = -4
    keyLight.shadow.camera.right = 4
    keyLight.shadow.camera.top = 4
    keyLight.shadow.camera.bottom = -4
    keyLight.shadow.bias = -0.0005
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xbcd6ea, 0.95)
    fillLight.position.set(-5.5, 2.5, 3)
    scene.add(fillLight)

    const rearFillLight = new THREE.DirectionalLight(0xffe9d2, 0.85)
    rearFillLight.position.set(1.5, 3.0, -6)
    scene.add(rearFillLight)

    const rimLight = new THREE.SpotLight(0xd99058, 3.2, 16, Math.PI / 4, 0.65, 1.4)
    rimLight.position.set(-3.5, 4.5, -4.5)
    scene.add(rimLight)

    const internalLight = new THREE.PointLight(0xd9884e, 2.8, 5.8, 1.8)
    internalLight.position.set(-0.35, 0.05, 0.1)
    scene.add(internalLight)

    // Cursor-tracking studio specular light gliding across brushed titanium & copper
    const cursorLight = new THREE.PointLight(0xfff4e6, 2.2, 8.5, 1.6)
    cursorLight.position.set(1.2, 1.2, 3.2)
    scene.add(cursorLight)

    // Subtle Architectural Studio Shadow Floor
    const floorY = -1.335
    const shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.ShadowMaterial({ opacity: 0.42 })
    )
    shadowFloor.rotation.x = -Math.PI / 2
    shadowFloor.position.y = floorY
    shadowFloor.receiveShadow = true
    scene.add(shadowFloor)

    const floorCanvas = document.createElement('canvas')
    floorCanvas.width = 512
    floorCanvas.height = 512
    const fCtx = floorCanvas.getContext('2d')!
    const fGrad = fCtx.createRadialGradient(256, 256, 20, 256, 256, 240)
    fGrad.addColorStop(0, 'rgba(255,255,255,0.065)')
    fGrad.addColorStop(0.55, 'rgba(255,255,255,0.018)')
    fGrad.addColorStop(1, 'rgba(255,255,255,0)')
    fCtx.fillStyle = fGrad
    fCtx.fillRect(0, 0, 512, 512)
    const floorGlowTex = new THREE.CanvasTexture(floorCanvas)
    const floorDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 7.2),
      new THREE.MeshBasicMaterial({
        map: floorGlowTex,
        transparent: true,
        depthWrite: false,
      })
    )
    floorDisc.rotation.x = -Math.PI / 2
    floorDisc.position.y = floorY + 0.002
    scene.add(floorDisc)

    const brushedTex = createBrushedMetalTextures()

    // High-Craft PBR Materials
    const matteGraphiteMat = new THREE.MeshPhysicalMaterial({
      color: 0x1b1e22,
      metalness: 0.68,
      roughness: 0.36,
      roughnessMap: brushedTex,
      bumpMap: brushedTex,
      bumpScale: 0.004,
      clearcoat: 0.18,
      clearcoatRoughness: 0.4,
    })

    const darkAnodizedMat = new THREE.MeshPhysicalMaterial({
      color: 0x111316,
      metalness: 0.78,
      roughness: 0.28,
      roughnessMap: brushedTex,
    })

    const brushedSteelMat = new THREE.MeshPhysicalMaterial({
      color: 0xc2c8ce,
      metalness: 0.92,
      roughness: 0.22,
      roughnessMap: brushedTex,
      bumpMap: brushedTex,
      bumpScale: 0.003,
    })

    const pureCopperMat = new THREE.MeshPhysicalMaterial({
      color: 0xc87d4e,
      metalness: 0.95,
      roughness: 0.2,
      roughnessMap: brushedTex,
      emissive: new THREE.Color(0x522208),
      emissiveIntensity: 0.35,
      clearcoat: 0.25,
    })

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc6a468,
      metalness: 0.92,
      roughness: 0.24,
    })

    const carbonBladeMat = new THREE.MeshPhysicalMaterial({
      color: 0x16191d,
      metalness: 0.45,
      roughness: 0.22,
      clearcoat: 0.72,
      clearcoatRoughness: 0.16,
    })

    const pcbMat = new THREE.MeshStandardMaterial({
      color: 0x13261d,
      metalness: 0.3,
      roughness: 0.45,
    })

    const pcbLedMat = new THREE.MeshBasicMaterial({
      color: 0x4ade80,
    })

    const smokedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b0e12,
      metalness: 0.1,
      roughness: 0.06,
      transmission: 0.45,
      thickness: 0.12,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.72,
    })

    const unitGroup = new THREE.Group()
    unitGroup.position.y = 0.02
    scene.add(unitGroup)

    const rearChassisGroup = new THREE.Group()
    const rightDoorGroup = new THREE.Group()
    const heatExchangerGroup = new THREE.Group()
    const compressorGroup = new THREE.Group()
    const turbineGroup = new THREE.Group()
    const frontPanelGroup = new THREE.Group()
    const topCapGroup = new THREE.Group()

    unitGroup.add(
      rearChassisGroup,
      rightDoorGroup,
      heatExchangerGroup,
      compressorGroup,
      turbineGroup,
      frontPanelGroup,
      topCapGroup
    )

    // =========================================================================
    // 1. ARCHITECTURAL CHASSIS BASE, MOUNTING RAILS & OPEN-GRILLE REAR FRAME
    // =========================================================================
    const W = 3.25
    const H = 2.28
    const D = 1.08

    const baseShape = createRoundedRectShape(W, D, 0.08)
    const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 4,
    })
    baseGeo.rotateX(Math.PI / 2)
    const basePan = new THREE.Mesh(baseGeo, darkAnodizedMat)
    basePan.position.set(0, -H / 2 + 0.06, 0)
    basePan.castShadow = true
    basePan.receiveShadow = true
    rearChassisGroup.add(basePan)

    // Anti-vibration architectural steel feet + rubber damper pads
    const footGeo = new THREE.BoxGeometry(0.42, 0.12, D * 0.94)
    ;[-1.12, 1.12].forEach((fx) => {
      const foot = new THREE.Mesh(footGeo, darkAnodizedMat)
      foot.position.set(fx, -H / 2 - 0.12, 0)
      foot.castShadow = true
      foot.receiveShadow = true
      rearChassisGroup.add(foot)

      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.03, D * 0.98),
        new THREE.MeshStandardMaterial({ color: 0x08090a, roughness: 0.9 })
      )
      pad.position.set(fx, -H / 2 - 0.19, 0)
      rearChassisGroup.add(pad)
    })

    // Rear structural frame WITH open air-intake window exposing the 44-fin coil from behind!
    const backWallShape = createRoundedRectShape(W - 0.06, H - 0.08, 0.06)
    const rearIntakeHole = new THREE.Path()
    rearIntakeHole.moveTo(-1.42, -0.84)
    rearIntakeHole.lineTo(0.48, -0.84)
    rearIntakeHole.lineTo(0.48, 0.84)
    rearIntakeHole.lineTo(-1.42, 0.84)
    rearIntakeHole.closePath()
    backWallShape.holes.push(rearIntakeHole)

    const backWallGeo = new THREE.ExtrudeGeometry(backWallShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 3,
    })
    const backWall = new THREE.Mesh(backWallGeo, matteGraphiteMat)
    backWall.position.set(0, 0, -D / 2)
    backWall.castShadow = true
    backWall.receiveShadow = true
    rearChassisGroup.add(backWall)

    // Protective rear wire-mesh coil guard across the open rear window
    for (let i = -5; i <= 5; i++) {
      const wireH = new THREE.Mesh(
        new THREE.BoxGeometry(1.9, 0.01, 0.012),
        darkAnodizedMat
      )
      wireH.position.set(-0.47, i * 0.15, -D / 2 - 0.005)
      rearChassisGroup.add(wireH)
    }
    for (let i = 0; i < 6; i++) {
      const wireV = new THREE.Mesh(
        new THREE.BoxGeometry(0.01, 1.68, 0.012),
        darkAnodizedMat
      )
      wireV.position.set(-1.32 + i * 0.34, 0, -D / 2 - 0.005)
      rearChassisGroup.add(wireV)
    }

    // Right architectural service door (slides open in Cutaway & Copper Core views)
    const rightSidePanel = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, H - 0.08, D - 0.06),
      matteGraphiteMat
    )
    rightSidePanel.position.set(W / 2 - 0.03, 0, 0)
    rightSidePanel.castShadow = true
    rightDoorGroup.add(rightSidePanel)

    for (let i = 0; i < 3; i++) {
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.018, 0.035, D * 0.56),
        darkAnodizedMat
      )
      rib.position.set(W / 2 + 0.004, 0.55 - i * 0.14, 0.02)
      rightDoorGroup.add(rib)
    }

    // Internal partition wall separating fan chamber (left) from inverter compressor bay (right)
    const dividerWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, H - 0.16, D - 0.14),
      darkAnodizedMat
    )
    dividerWall.position.set(0.62, 0, -0.02)
    rearChassisGroup.add(dividerWall)

    // Left louvered intake frame
    const leftFrameTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.16, D - 0.08),
      matteGraphiteMat
    )
    leftFrameTop.position.set(-W / 2 + 0.03, H / 2 - 0.12, 0)
    const leftFrameBot = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.16, D - 0.08),
      matteGraphiteMat
    )
    leftFrameBot.position.set(-W / 2 + 0.03, -H / 2 + 0.12, 0)
    rearChassisGroup.add(leftFrameTop, leftFrameBot)

    for (let i = -7; i <= 7; i++) {
      const slat = new THREE.Mesh(
        new THREE.BoxGeometry(0.055, 0.024, D - 0.18),
        darkAnodizedMat
      )
      slat.position.set(-W / 2 + 0.03, i * 0.12, 0)
      slat.rotation.z = 0.25
      rearChassisGroup.add(slat)
    }

    // Top monolithic beveled aluminum cap
    const topShape = createRoundedRectShape(W + 0.04, D + 0.04, 0.09)
    const topGeo = new THREE.ExtrudeGeometry(topShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 4,
    })
    topGeo.rotateX(Math.PI / 2)
    const topLid = new THREE.Mesh(topGeo, matteGraphiteMat)
    topLid.position.set(0, H / 2 + 0.07, 0)
    topLid.castShadow = true
    topLid.receiveShadow = true
    topCapGroup.add(topLid)

    const topTrim = new THREE.Mesh(
      new THREE.BoxGeometry(W - 0.2, 0.016, 0.02),
      brushedSteelMat
    )
    topTrim.position.set(0, H / 2 + 0.02, D / 2 + 0.035)
    topCapGroup.add(topTrim)

    // =========================================================================
    // 2. PRECISION 44-FIN ALUMINUM & COPPER HEAT EXCHANGER (INSTANCED)
    // =========================================================================
    const finCount = 44
    const finGeo = new THREE.BoxGeometry(0.012, H - 0.34, 0.26)
    const finInstanced = new THREE.InstancedMesh(finGeo, brushedSteelMat, finCount)
    const dummy = new THREE.Object3D()
    for (let i = 0; i < finCount; i++) {
      const x = -1.48 + (i / (finCount - 1)) * 2.02
      dummy.position.set(x, 0, -0.3)
      dummy.updateMatrix()
      finInstanced.setMatrixAt(i, dummy.matrix)
    }
    finInstanced.castShadow = true
    heatExchangerGroup.add(finInstanced)

    const rowCount = 7
    for (let r = 0; r < rowCount; r++) {
      const y = -0.78 + (r / (rowCount - 1)) * 1.56
      const tubeFront = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.028, 2.12, 16),
        pureCopperMat
      )
      tubeFront.rotation.z = Math.PI / 2
      tubeFront.position.set(-0.47, y, -0.22)
      heatExchangerGroup.add(tubeFront)

      const tubeBack = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.028, 2.12, 16),
        pureCopperMat
      )
      tubeBack.rotation.z = Math.PI / 2
      tubeBack.position.set(-0.47, y, -0.36)
      heatExchangerGroup.add(tubeBack)

      const uBend = new THREE.Mesh(
        new THREE.TorusGeometry(0.07, 0.028, 12, 24, Math.PI),
        pureCopperMat
      )
      uBend.rotation.y = Math.PI / 2
      uBend.position.set(0.58, y, -0.29)
      heatExchangerGroup.add(uBend)
    }

    const headerPipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 1.58, 20),
      pureCopperMat
    )
    headerPipe.position.set(0.76, -0.02, -0.29)
    heatExchangerGroup.add(headerPipe)

    // External Copper Refrigerant Line-Set + Machined Brass Flare Valves
    const extLine1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.18, -0.58, -0.18),
      new THREE.Vector3(1.62, -0.58, -0.18),
      new THREE.Vector3(1.86, -0.58, -0.18),
      new THREE.Vector3(1.94, -0.72, -0.18),
      new THREE.Vector3(1.94, -1.26, -0.18),
    ])
    const extLine2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.18, -0.34, 0.06),
      new THREE.Vector3(1.62, -0.34, 0.06),
      new THREE.Vector3(1.78, -0.34, 0.06),
      new THREE.Vector3(1.85, -0.48, 0.06),
      new THREE.Vector3(1.85, -1.26, 0.06),
    ])
    const lineMesh1 = new THREE.Mesh(
      new THREE.TubeGeometry(extLine1, 28, 0.044, 16, false),
      pureCopperMat
    )
    const lineMesh2 = new THREE.Mesh(
      new THREE.TubeGeometry(extLine2, 28, 0.032, 16, false),
      pureCopperMat
    )
    lineMesh1.castShadow = true
    lineMesh2.castShadow = true
    heatExchangerGroup.add(lineMesh1, lineMesh2)

    const valveGeo = new THREE.CylinderGeometry(0.072, 0.072, 0.14, 6)
    const valve1 = new THREE.Mesh(valveGeo, brassMat)
    valve1.rotation.z = Math.PI / 2
    valve1.position.set(1.66, -0.58, -0.18)
    const valve2 = new THREE.Mesh(valveGeo, brassMat)
    valve2.rotation.z = Math.PI / 2
    valve2.position.set(1.66, -0.34, 0.06)
    heatExchangerGroup.add(valve1, valve2)

    // =========================================================================
    // 3. DETAILED INVERTER SCROLL COMPRESSOR, ACCUMULATOR & FINNED PCB MODULE
    // =========================================================================
    const compBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.3, 0.96, 32),
      darkAnodizedMat
    )
    compBody.position.set(1.04, -0.48, 0.06)
    compBody.castShadow = true
    compressorGroup.add(compBody)

    const compDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      darkAnodizedMat
    )
    compDome.position.set(1.04, 0.0, 0.06)
    compressorGroup.add(compDome)

    // Machined top flange collar + 3 mounting bolts
    const compFlange = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.035, 32),
      brushedSteelMat
    )
    compFlange.position.set(1.04, -0.02, 0.06)
    compressorGroup.add(compFlange)

    // Secondary Suction Accumulator Cylinder beside compressor
    const accum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.62, 24),
      matteGraphiteMat
    )
    accum.position.set(1.38, -0.56, 0.18)
    compressorGroup.add(accum)

    const accumBridge = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.38, -0.24, 0.18),
      new THREE.Vector3(1.38, -0.08, 0.18),
      new THREE.Vector3(1.22, -0.08, 0.12),
      new THREE.Vector3(1.04, -0.14, 0.06),
    ])
    compressorGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(accumBridge, 20, 0.024, 10, false), pureCopperMat)
    )

    // Copper discharge loop to main header
    const dischargeLoop = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.04, 0.28, 0.06),
      new THREE.Vector3(1.04, 0.56, 0.06),
      new THREE.Vector3(0.92, 0.62, -0.15),
      new THREE.Vector3(0.76, 0.62, -0.29),
    ])
    compressorGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(dischargeLoop, 24, 0.03, 12, false), pureCopperMat)
    )

    // Detailed Inverter Control Board with Aluminum Heatsink Fins + Capacitors + Status LED
    const inverterChassis = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.08, 0.62),
      pcbMat
    )
    inverterChassis.position.set(1.12, 0.68, 0.05)
    compressorGroup.add(inverterChassis)

    // 9 Milled aluminum heatsink fins atop the inverter PCB
    for (let f = 0; f < 9; f++) {
      const hsFin = new THREE.Mesh(
        new THREE.BoxGeometry(0.018, 0.18, 0.54),
        brushedSteelMat
      )
      hsFin.position.set(0.84 + f * 0.068, 0.81, 0.05)
      compressorGroup.add(hsFin)
    }

    // Two power capacitors mounted on PCB edge
    ;[-0.14, 0.14].forEach((cz) => {
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.16, 18),
        darkAnodizedMat
      )
      cap.position.set(1.42, 0.78, 0.05 + cz)
      compressorGroup.add(cap)
    })

    // Tiny diagnostic heartbeat LED on PCB
    const pcbLed = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), pcbLedMat)
    pcbLed.position.set(1.46, 0.72, 0.28)
    compressorGroup.add(pcbLed)

    // =========================================================================
    // 4. SWEPT-BACK 5-BLADE AXIAL TURBINE IMPELLER (LEFT CHAMBER)
    // =========================================================================
    turbineGroup.position.set(-0.46, 0.0, 0.14)

    const hubBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.28, 0.24, 36),
      brushedSteelMat
    )
    hubBody.rotation.x = Math.PI / 2
    turbineGroup.add(hubBody)

    const hubSpinner = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      darkAnodizedMat
    )
    hubSpinner.rotation.x = Math.PI / 2
    hubSpinner.position.z = 0.12
    turbineGroup.add(hubSpinner)

    const centerNut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.06, 6),
      brassMat
    )
    centerNut.rotation.x = Math.PI / 2
    centerNut.position.z = 0.35
    turbineGroup.add(centerNut)

    const bladeShape = new THREE.Shape()
    bladeShape.moveTo(0.0, -0.1)
    bladeShape.bezierCurveTo(0.28, -0.24, 0.68, -0.22, 0.86, -0.04)
    bladeShape.bezierCurveTo(0.92, 0.14, 0.74, 0.3, 0.48, 0.28)
    bladeShape.bezierCurveTo(0.24, 0.24, 0.08, 0.14, 0.0, 0.1)
    bladeShape.closePath()

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.022,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    })

    const numBlades = 5
    for (let i = 0; i < numBlades; i++) {
      const pivot = new THREE.Group()
      pivot.rotation.z = (i / numBlades) * Math.PI * 2
      const blade = new THREE.Mesh(bladeGeo, carbonBladeMat)
      blade.position.set(0.16, 0, -0.01)
      blade.rotation.x = 0.44
      blade.rotation.y = -0.1
      blade.castShadow = true
      pivot.add(blade)
      turbineGroup.add(pivot)
    }

    // =========================================================================
    // 5. ARCHITECTURAL FRONT FACEPLATE, VENTURI SHROUD, OLED & BRANDED EMBLEM
    // =========================================================================
    const frontShape = createRoundedRectShape(W, H, 0.08)
    const fanHole = new THREE.Path()
    fanHole.absarc(-0.46, 0, 0.96, 0, Math.PI * 2, true)
    frontShape.holes.push(fanHole)

    const frontGeo = new THREE.ExtrudeGeometry(frontShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 4,
    })
    const frontPlate = new THREE.Mesh(frontGeo, matteGraphiteMat)
    frontPlate.position.set(0, 0, D / 2 - 0.06)
    frontPlate.castShadow = true
    frontPlate.receiveShadow = true
    frontPanelGroup.add(frontPlate)

    const bezelRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.975, 0.036, 20, 72),
      brushedSteelMat
    )
    bezelRing.position.set(-0.46, 0, D / 2 + 0.03)
    frontPanelGroup.add(bezelRing)

    const shroudBarrelMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f1114,
      metalness: 0.72,
      roughness: 0.34,
      side: THREE.DoubleSide,
    })
    const shroudBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.96, 1.0, 0.36, 64, 1, true),
      shroudBarrelMat
    )
    shroudBarrel.rotation.x = Math.PI / 2
    shroudBarrel.position.set(-0.46, 0, D / 2 - 0.16)
    frontPanelGroup.add(shroudBarrel)

    const screwGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.02, 6)
    ;[
      [-W / 2 + 0.12, H / 2 - 0.12],
      [W / 2 - 0.12, H / 2 - 0.12],
      [-W / 2 + 0.12, -H / 2 + 0.12],
      [W / 2 - 0.12, -H / 2 + 0.12],
    ].forEach(([sx, sy]) => {
      const screw = new THREE.Mesh(screwGeo, brushedSteelMat)
      screw.rotation.x = Math.PI / 2
      screw.position.set(sx, sy, D / 2 + 0.036)
      frontPanelGroup.add(screw)
    })

    for (let i = 0; i < 4; i++) {
      const frontRib = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.022, 0.018),
        darkAnodizedMat
      )
      frontRib.position.set(1.06, -0.35 - i * 0.13, D / 2 + 0.032)
      frontPanelGroup.add(frontRib)
    }

    const grilleRadii = [0.28, 0.46, 0.64, 0.82]
    grilleRadii.forEach((r) => {
      const gRing = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.0085, 10, 72),
        darkAnodizedMat
      )
      gRing.position.set(-0.46, 0, D / 2 + 0.06)
      frontPanelGroup.add(gRing)
    })
    for (let s = 0; s < 3; s++) {
      const spoke = new THREE.Mesh(
        new THREE.BoxGeometry(1.9, 0.014, 0.016),
        darkAnodizedMat
      )
      spoke.position.set(-0.46, 0, D / 2 + 0.055)
      spoke.rotation.z = (s / 3) * Math.PI
      frontPanelGroup.add(spoke)
    }

    const statusSlitMat = new THREE.MeshStandardMaterial({
      color: 0xd99058,
      emissive: new THREE.Color(0xd99058),
      emissiveIntensity: 1.4,
      roughness: 0.2,
    })
    const statusSlit = new THREE.Mesh(
      new THREE.BoxGeometry(0.78, 0.016, 0.02),
      statusSlitMat
    )
    statusSlit.position.set(1.06, 0.24, D / 2 + 0.036)
    frontPanelGroup.add(statusSlit)

    // Live OLED Telemetry Display
    const oledCanvas = document.createElement('canvas')
    oledCanvas.width = 512
    oledCanvas.height = 160
    const oledCtx = oledCanvas.getContext('2d')!
    drawChassisOLED(oledCtx, stateRef.current.mode, stateRef.current.targetTemp)
    const oledTexture = new THREE.CanvasTexture(oledCanvas)
    oledTexture.anisotropy = 8
    oledRef.current = { ctx: oledCtx, texture: oledTexture }

    const oledScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.84, 0.26),
      new THREE.MeshBasicMaterial({ map: oledTexture })
    )
    oledScreen.position.set(1.06, 0.56, D / 2 + 0.043)
    frontPanelGroup.add(oledScreen)

    const oledGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 0.3, 0.018),
      smokedGlassMat
    )
    oledGlass.position.set(1.06, 0.56, D / 2 + 0.048)
    frontPanelGroup.add(oledGlass)

    // Branded metallic TRUETEMP nameplate with official flame/ice emblem & clean kerning
    const badgeCanvas = document.createElement('canvas')
    badgeCanvas.width = 560
    badgeCanvas.height = 116
    const bCtx = badgeCanvas.getContext('2d')!

    const drawBadge = (logoImg?: HTMLImageElement) => {
      bCtx.clearRect(0, 0, 560, 116)
      const textX = logoImg ? 102 : 12
      if (logoImg) {
        const lh = 84
        const lw = lh * (logoImg.naturalWidth / logoImg.naturalHeight)
        bCtx.drawImage(logoImg, 8, (116 - lh) / 2, lw, lh)
      }
      bCtx.fillStyle = 'rgba(238, 234, 226, 0.85)'
      bCtx.font = '600 32px "Inter", system-ui, sans-serif'
      drawSpacedText(bCtx, 'TRUETEMP', textX, 54, 4.5)

      bCtx.fillStyle = 'rgba(210, 152, 98, 0.82)'
      bCtx.font = '500 15px "IBM Plex Mono", monospace'
      drawSpacedText(bCtx, 'QUALITY COMES FIRST', textX + 2, 86, 1.5)
    }

    drawBadge()
    const badgeTex = new THREE.CanvasTexture(badgeCanvas)
    badgeTex.anisotropy = 8

    const logoLoader = new Image()
    logoLoader.onload = () => {
      if (disposed) return
      drawBadge(logoLoader)
      badgeTex.needsUpdate = true
    }
    logoLoader.src = '/images/logo-mark.png'

    const badgePlate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.86, 0.178),
      new THREE.MeshBasicMaterial({ map: badgeTex, transparent: true })
    )
    badgePlate.position.set(1.06, 0.01, D / 2 + 0.042)
    frontPanelGroup.add(badgePlate)

    const seamLine = new THREE.Mesh(
      new THREE.BoxGeometry(0.012, H - 0.12, 0.025),
      darkAnodizedMat
    )
    seamLine.position.set(0.58, 0, D / 2 + 0.035)
    frontPanelGroup.add(seamLine)

    // =========================================================================
    // 6. CUSTOM GLSL LAMINAR AIRFLOW STREAMLINE RIBBONS + FINE OPTICAL MOTES
    // =========================================================================
    const airflowUniforms = {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(0xd99058) },
      uOpacity: { value: 0.36 },
      uSpeed: { value: 1.0 },
    }

    const airflowShaderMat = new THREE.ShaderMaterial({
      uniforms: airflowUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uSpeed;
        varying vec2 vUv;

        void main() {
          float flow = fract(vUv.x * 1.4 - uTime * uSpeed * 0.45);
          float pulse = smoothstep(0.0, 0.28, flow) * smoothstep(0.85, 0.32, flow);
          float endFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
          float alpha = pulse * endFade * uOpacity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    })

    const airflowGroup = new THREE.Group()
    unitGroup.add(airflowGroup)

    const ribbonCount = 16
    for (let i = 0; i < ribbonCount; i++) {
      const a0 = (i / ribbonCount) * Math.PI * 2
      const rIn = 0.32 + (i % 3) * 0.24
      const pts: THREE.Vector3[] = []
      for (let step = 0; step <= 14; step++) {
        const t = step / 14
        const z = -0.82 + t * 3.15
        const twist = t * 1.35
        const spread = t > 0.35 ? 1 + (t - 0.35) * 0.42 : 1
        const r = rIn * spread
        const x = -0.46 + Math.cos(a0 + twist) * r
        const y = Math.sin(a0 + twist) * r
        pts.push(new THREE.Vector3(x, y, z))
      }
      const curve = new THREE.CatmullRomCurve3(pts)
      const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.009, 6, false)
      airflowGroup.add(new THREE.Mesh(tubeGeo, airflowShaderMat))
    }

    // =========================================================================
    // 3D CALLOUT ANCHORS (Attached directly to moving sub-assemblies!)
    // =========================================================================
    const calloutAnchors: Record<string, THREE.Object3D> = {}

    const impAnchor = new THREE.Object3D()
    impAnchor.position.set(0.0, 0.56, 0.22)
    turbineGroup.add(impAnchor)
    calloutAnchors.impeller = impAnchor

    const coilAnchor = new THREE.Object3D()
    coilAnchor.position.set(-0.92, 0.58, -0.3)
    heatExchangerGroup.add(coilAnchor)
    calloutAnchors.coil = coilAnchor

    const compAnchor = new THREE.Object3D()
    compAnchor.position.set(1.06, 0.28, 0.12)
    compressorGroup.add(compAnchor)
    calloutAnchors.compressor = compAnchor

    const manAnchor = new THREE.Object3D()
    manAnchor.position.set(1.74, -0.46, -0.08)
    heatExchangerGroup.add(manAnchor)
    calloutAnchors.manifold = manAnchor

    // =========================================================================
    // INTERACTIVE ORBIT + CINEMATIC CAMERA PRESETS
    // =========================================================================
    const PRESET_VIEWS: Record<
      CameraPreset,
      { camPos: THREE.Vector3; lookAt: THREE.Vector3; rotY: number; rotX: number }
    > = {
      exterior: {
        camPos: new THREE.Vector3(1.55, 0.45, 6.25),
        lookAt: new THREE.Vector3(0.0, -0.05, 0),
        rotY: -0.22,
        rotX: 0.06,
      },
      cutaway: {
        camPos: new THREE.Vector3(2.45, 1.12, 7.05),
        lookAt: new THREE.Vector3(0.1, 0.04, 0.1),
        rotY: -0.36,
        rotX: 0.12,
      },
      copper: {
        camPos: new THREE.Vector3(3.45, 0.22, 3.55),
        lookAt: new THREE.Vector3(0.82, -0.1, -0.05),
        rotY: -0.15,
        rotX: 0.04,
      },
      airflow: {
        camPos: new THREE.Vector3(-2.65, 0.55, 5.85),
        lookAt: new THREE.Vector3(-0.3, 0.0, 0.6),
        rotY: 0.18,
        rotX: 0.06,
      },
    }

    let isDragging = false
    let prevX = 0
    let prevY = 0
    let userYaw = 0
    let userPitch = 0
    let pointerX = 0
    let pointerY = 0
    let lightTargetX = 1.2
    let lightTargetY = 1.2
    let lastPreset: CameraPreset = stateRef.current.preset

    resetOrbitRef.current = () => {
      userYaw = 0
      userPitch = 0
      setHasUserRotated(false)
    }

    const currentLookAt = PRESET_VIEWS[lastPreset].lookAt.clone()
    const projVec = new THREE.Vector3()

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true
      prevX = e.clientX
      prevY = e.clientY
      renderer.domElement.style.cursor = 'grabbing'
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      pointerX = nx * 0.14
      pointerY = ny * 0.09
      lightTargetX = nx * 5.2
      lightTargetY = -ny * 3.8 + 0.8

      if (!isDragging) return
      const dx = e.clientX - prevX
      const dy = e.clientY - prevY
      prevX = e.clientX
      prevY = e.clientY
      userYaw += dx * 0.007
      userPitch = Math.max(-0.48, Math.min(0.48, userPitch + dy * 0.005))
      if (Math.abs(userYaw) > 0.08 || Math.abs(userPitch) > 0.06) {
        setHasUserRotated(true)
      }
    }

    const onPointerUp = () => {
      isDragging = false
      renderer.domElement.style.cursor = 'grab'
    }

    renderer.domElement.style.cursor = 'grab'
    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width
        const h = entry.contentRect.height
        if (w > 0 && h > 0) {
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }
      }
    })
    resizeObserver.observe(container)

    const warmAccent = new THREE.Color(0xd99058)
    const coolAccent = new THREE.Color(0x8ecae6)
    const warmCopperGlow = new THREE.Color(0x6e2c0b)
    const coolCopperGlow = new THREE.Color(0x113d56)
    const warmCursorCol = new THREE.Color(0xffe9d2)
    const coolCursorCol = new THREE.Color(0xdcf2ff)

    const clock = new THREE.Clock()
    let animId = 0

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const dt = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.getElapsedTime()

      const { mode: currMode, targetTemp: currTemp, preset: currPreset } = stateRef.current
      const isHeat = currMode === 'heat'

      if (currPreset !== lastPreset) {
        lastPreset = currPreset
        userYaw = 0
        userPitch = 0
      }

      const targetView = PRESET_VIEWS[currPreset]
      const isCutaway = currPreset === 'cutaway'
      const isCopper = currPreset === 'copper'
      const isAirflow = currPreset === 'airflow'

      // Smooth cinematic camera glide
      camera.position.lerp(targetView.camPos, dt * 3.6)
      currentLookAt.lerp(targetView.lookAt, dt * 3.6)
      camera.lookAt(currentLookAt)

      // Smooth architectural exploded layer separation
      const targetFrontZ = isCutaway ? 1.18 : isCopper ? 0.48 : 0
      const targetTopY = isCutaway ? 0.68 : isCopper ? 0.48 : 0
      const targetRightDoorX = isCutaway ? 1.05 : isCopper ? 1.45 : 0
      const targetTurbineZ = isCutaway ? 0.56 : 0.14
      const targetExchangerZ = isCutaway ? -0.35 : 0

      frontPanelGroup.position.z += (targetFrontZ - frontPanelGroup.position.z) * dt * 4.5
      topCapGroup.position.y += (targetTopY - topCapGroup.position.y) * dt * 4.5
      rightDoorGroup.position.x += (targetRightDoorX - rightDoorGroup.position.x) * dt * 4.5
      turbineGroup.position.z += (targetTurbineZ - turbineGroup.position.z) * dt * 4.5
      heatExchangerGroup.position.z += (targetExchangerZ - heatExchangerGroup.position.z) * dt * 4.5

      // Smooth thermal material transitions
      const lerpK = dt * 3.2
      const targetCol = isHeat ? warmAccent : coolAccent
      statusSlitMat.color.lerp(targetCol, lerpK)
      statusSlitMat.emissive.lerp(targetCol, lerpK)
      internalLight.color.lerp(targetCol, lerpK)
      rimLight.color.lerp(targetCol, lerpK)
      pureCopperMat.emissive.lerp(isHeat ? warmCopperGlow : coolCopperGlow, lerpK)
      airflowUniforms.uColor.value.lerp(targetCol, lerpK)

      // Subtle diagnostic LED heartbeat on inverter PCB
      const ledPulse = 0.5 + 0.5 * Math.sin(elapsed * 3.2)
      pcbLedMat.color.setRGB(0.25 + ledPulse * 0.2, 0.72 + ledPulse * 0.25, 0.42)

      const targetFlowOpacity = isAirflow ? 0.72 : isCutaway ? 0.42 : isCopper ? 0.12 : 0.3
      airflowUniforms.uOpacity.value += (targetFlowOpacity - airflowUniforms.uOpacity.value) * dt * 3.5

      const loadFactor = 0.85 + Math.abs(currTemp - 69) * 0.08
      airflowUniforms.uSpeed.value = loadFactor * (isHeat ? 1.0 : 1.2)
      airflowUniforms.uTime.value = elapsed

      const dir = isHeat ? -1 : 1
      turbineGroup.rotation.z += dt * 3.6 * loadFactor * dir

      cursorLight.position.x += (lightTargetX - cursorLight.position.x) * dt * 4.5
      cursorLight.position.y += (lightTargetY - cursorLight.position.y) * dt * 4.5
      cursorLight.color.lerp(isHeat ? warmCursorCol : coolCursorCol, lerpK)

      const studioFloatYaw = isDragging ? 0 : Math.sin(elapsed * 0.55) * 0.045
      const desiredRotY = targetView.rotY + userYaw + (isDragging ? 0 : pointerX) + studioFloatYaw
      const desiredRotX = targetView.rotX + userPitch + (isDragging ? 0 : pointerY)
      unitGroup.rotation.y += (desiredRotY - unitGroup.rotation.y) * dt * 4.5
      unitGroup.rotation.x += (desiredRotX - unitGroup.rotation.x) * dt * 4.5

      renderer.render(scene, camera)

      // Project live 3D engineering callout anchors directly to 2D overlay without React re-renders
      const cw = container.clientWidth
      const ch = container.clientHeight
      unitGroup.updateMatrixWorld()
      for (const def of CALLOUT_DEFS) {
        const el = calloutElRefs.current[def.id]
        const anchor = calloutAnchors[def.id]
        if (!el || !anchor) continue

        const shouldShow = def.visibleIn.includes(currPreset)
        if (!shouldShow) {
          el.style.opacity = '0'
          continue
        }

        anchor.getWorldPosition(projVec)
        projVec.project(camera)

        const sx = (projVec.x * 0.5 + 0.5) * cw
        const sy = (-projVec.y * 0.5 + 0.5) * ch
        const inView = projVec.z < 1 && sx > 24 && sx < cw - 24 && sy > 24 && sy < ch - 24

        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`
        el.style.opacity = inView ? '1' : '0'
      }
    }

    animate()

    return () => {
      disposed = true
      cancelAnimationFrame(animId)
      resizeObserver.disconnect()
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      envRT.dispose()
      brushedTex.dispose()
      floorGlowTex.dispose()
      oledTexture.dispose()
      badgeTex.dispose()
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      data-cursor="drag"
      className="relative w-full h-full min-h-[380px] select-none touch-none overflow-hidden"
      aria-label="Interactive Architectural 3D Inverter Heat Pump"
    >
      {/* Live 3D-Projected Swiss Engineering Callout Pins (visible in Cutaway / Copper / Airflow) */}
      <div className="pointer-events-none absolute inset-0 z-10 hidden sm:block">
        {CALLOUT_DEFS.map((def) => (
          <div
            key={def.id}
            ref={(el) => {
              calloutElRefs.current[def.id] = el
            }}
            style={{ opacity: 0 }}
            className="absolute top-0 left-0 transition-opacity duration-300 will-change-transform"
          >
            <div className="flex items-center gap-2 -translate-x-[5px] -translate-y-1/2">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-55" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#f3f1ec] border border-[var(--accent)]" />
              </span>
              <span className="w-5 h-px bg-white/35 shrink-0" />
              <div className="bg-[#0a0b0d]/82 backdrop-blur-md border border-white/15 px-2.5 py-1.5 whitespace-nowrap">
                <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#f3f1ec] leading-none">
                  {def.label}
                </div>
                <div className="font-mono text-[8.5px] text-[#a39f98] mt-1 leading-none">
                  {def.sublabel}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Subtle Reset Camera Button when user drags the 3D unit */}
      {hasUserRotated && (
        <button
          type="button"
          onClick={() => resetOrbitRef.current?.()}
          className="cursor-pointer absolute bottom-3 right-2 z-20 px-3 py-1.5 bg-[#0a0b0d]/80 backdrop-blur-md border border-white/15 hover:border-[var(--accent)] font-mono text-[10px] uppercase tracking-[0.14em] text-[#d6d3cb] hover:text-white transition-colors"
        >
          Reset Angle
        </button>
      )}
    </div>
  )
}
