const RIPPLE_SHADER_SOURCE = `
uniform float2 u_origin;
uniform float u_time;
uniform float u_amplitude;
uniform float u_frequency;
uniform float u_decay;
uniform float u_speed;
uniform shader image;

half4 main(float2 position) {
  float dist = length(position - u_origin);
  
  float delay = dist / u_speed;
  
  float time = max(0.0, u_time - delay);
  
  float rippleAmount = u_amplitude * sin(u_frequency * time) * exp(-u_decay * time);
  float2 n = dist > 0.001 ? normalize(position - u_origin) : float2(0.0, 0.0);
  
  float2 newPosition = position + rippleAmount * n;
  
  half4 color = image.eval(newPosition);
  
  float brightness = 0.3 * (rippleAmount / max(u_amplitude, 0.001)) * color.a;
  color.rgb += brightness;
  
  return color;
}
`;

// The web cannot take a picture of a view, so there the wave is drawn on its own.
const RIPPLE_RING_SHADER_SOURCE = `
uniform float2 u_origin;
uniform float u_time;
uniform float u_amplitude;
uniform float u_frequency;
uniform float u_decay;
uniform float u_speed;

half4 main(float2 position) {
  if (u_time <= 0.0) return half4(0.0);
  float dist = length(position - u_origin);
  float front = u_time * u_speed * 0.45;
  float fade = exp(-u_time * u_decay * 0.3);
  float behind = front - dist;
  float envelope = smoothstep(-24.0, 0.0, behind) * (1.0 - smoothstep(0.0, 190.0, behind));
  float wave = sin(behind * 0.09) * envelope * fade;
  float light = max(wave, 0.0) * 0.8;
  float shade = max(-wave, 0.0) * 0.5;
  return half4(half3(light), light + shade);
}
`;

export { RIPPLE_RING_SHADER_SOURCE, RIPPLE_SHADER_SOURCE };
