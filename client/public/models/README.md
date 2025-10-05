# 3D Models Directory

This directory should contain your 3D model files for the C21/Cosmic Break robot parts.

## Supported File Format

- **GLB** (recommended): Binary glTF format that includes geometry, textures, and materials in a single file

## Required Model Files

To use the 3D Model Viewer, place your robot part models in this directory with the following naming convention:

### Iron Buster G Parts:
- `IB_Body.glb` - Main body chassis
- `IB_Arm.glb` - Arm unit
- `IB_Leg.glb` - Leg assembly  
- `IB_Head.glb` - Head/command unit
- `IB_Booster.glb` - Propulsion system

## How to Create 3D Models

### Option 1: Using Blender (Free)
1. Download and install [Blender](https://www.blender.org/)
2. Create your robot part models or import existing meshes
3. Apply materials and textures as needed
4. Export as GLB format:
   - File → Export → glTF 2.0 (.glb/.gltf)
   - Choose "GLB" format
   - Enable "Apply Modifiers" if using any

### Option 2: Using Other 3D Software
- **Maya**: Use the glTF export plugin
- **3ds Max**: Use the Babylon.js exporter for glTF
- **SketchUp**: Export to DAE, then convert to GLB using online converters

## Model Optimization Tips

1. **Keep polygon count reasonable** (under 10k triangles for web viewing)
2. **Use power-of-2 texture sizes** (512x512, 1024x1024, etc.)
3. **Combine materials when possible** to reduce draw calls
4. **Test your models** in the viewer after exporting

## Model Requirements

- Models should be centered at origin (0,0,0)
- Use appropriate scale (the viewer will auto-scale, but consistent sizing helps)
- Include proper normals for lighting
- Materials should use PBR workflow when possible

## Troubleshooting

If your models don't load:
1. Check the browser console for error messages
2. Verify file names match exactly (case-sensitive)
3. Ensure GLB files are properly exported
4. Test with a simple cube model first

## Example File Structure
