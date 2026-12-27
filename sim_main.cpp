extern "C" {

EMSCRIPTEN_KEEPALIVE
void sim_tick() {
    if (!dut) return;

    // Falling edge / low phase
    dut->clk = 0;
    dut->eval();
    contextp->timeInc(1);

    // Rising edge (triggers always @(posedge clk))
    dut->clk = 1;
    dut->eval();
    contextp->timeInc(1);
}

EMSCRIPTEN_KEEPALIVE
void sim_reset() {
    if (!dut) return;
    dut->rst_n = 0;
    sim_tick();      // Clock in the reset
    dut->rst_n = 1;
}

// Expose ports: sim_set_start, sim_set_comp_out, sim_get_dac_out, sim_get_eoc, sim_get_result...
}
