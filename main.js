function convertVoltage(vin, vref = 3.3) {
  // 1. Assert start for 1 clock cycle
  Module._sim_set_start(1);
  Module._sim_tick();
  Module._sim_set_start(0);

  // 2. Step clock cycle-by-cycle until End-of-Conversion (eoc == 1)
  while (Module._sim_get_eoc() === 0) {
    // Read current trial code from Verilog SAR register
    const dacCode = Module._sim_get_dac_out();

    // Behavioral DAC + Comparator in JS
    const vdac = (dacCode / 256) * vref;
    const compOut = vin >= vdac ? 1 : 0;

    // Feed comparator decision back into Verilog before next posedge clk
    Module._sim_set_comp_out(compOut);
    Module._sim_tick();
  }

  return Module._sim_get_result();
}
