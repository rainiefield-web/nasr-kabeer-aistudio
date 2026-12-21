#include "dispatch.hpp"
// Match the chapter order in nk/line.ts. Each six-second shot takes normalized time [0,1).
void scene(int index,F time){
  static void (*const chapters[])(F) = {
    foundry, preheat, press, cooling, tension, cutoff, stacking, ageing, wash, coat, curing, inspection, strapping, warehouse
  };
  if (index >= 0 && index < 14) chapters[index](time);
}
