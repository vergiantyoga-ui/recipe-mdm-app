// Cross-module reference checks — mirrors the poka-yoke delete guards
// described in the URS ("tidak dapat dihapus jika sudah tereferensi").

export function equipmentReferenceCount(equipmentId, machines) {
  return machines.filter((m) => m.equipment.some((e) => e.equipmentId === equipmentId)).length;
}

export function parameterReferenceCount(parameterId, machines, processes) {
  const inMachines = machines.filter((m) => m.parameterIds.includes(parameterId)).length;
  const inProcesses = processes.filter((p) => p.parameterIds.includes(parameterId)).length;
  return inMachines + inProcesses;
}

export function machineGroupReferenceCount(group, lossTolerance) {
  return lossTolerance.filter((lt) => lt.machineGroup === group).length;
}

export function processReferenceCount(process) {
  return process.usedInBR || 0;
}
