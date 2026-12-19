// The first image in each project is its cover. Position affects just the preview crop.
const projectPhotos = {
  irrigation: [
    ['blr-terminal.jpeg','Bengaluru Airport T2','Bells and Veils · Site view','A line of hanging gardens above the Terminal 2 entrance at Bengaluru Airport.',50],
    ['blr-bells.jpeg','Bengaluru Airport T2','Suspended planters','Two bell-shaped planters suspended from the terminal ceiling.',55],
    ['blr-planter.jpeg','Bengaluru Airport T2','Planter detail','A close view of foliage and the metal base of one hanging planter.',66],
    ['planters','Airport irrigation prototype','Watering lines and planters','The lab prototype with stepped rows of hanging pots connected to individual feed lines.',58],
    ['irrigation-valves','Airport irrigation prototype','Valve plumbing','Pipework, tubing and controller enclosures on the back of the watering rig.',46],
    ['planter-rig','Airport irrigation prototype','Full test rig','Front view of the freestanding irrigation rig and water supply hose.',55],
    ['airport-t2','Bengaluru Airport T2','Site reference · Hanging gardens','Suspended planters at Terminal 2, the setting for the irrigation proof of concept.',44]
  ],
  level: [
    ['level-sensors','Tank level monitor','Liquid level sensors','Yellow sensor enclosures on display beside a label for a solar-powered LiDAR level sensor.',72]
  ],
  smartbin: [
    ['smartbin-demo','SmartBin Pro','Reverse vending demonstration','The prototype shows the deposit count beside its illuminated intake.',50],
    ['smartbin-launch','SmartBin Pro','Mobile app launch','Opening the mobile app next to the recycling kiosk.',42],
    ['smartbin-app','SmartBin Pro','App and kiosk','The recycling app open on a phone in front of the SmartBin display.',42],
    ['smartbin-count','SmartBin Pro','Deposit counters','The machine display lists the number of deposited items by material.',39]
  ],
  incubator: [
    ['incubator','Egg incubator','Chamber layout','Eggs inside an insulated chamber with lamps, fans and a water dish.',51],
    ['incubator-hatch','Egg incubator','Hatching','A newly hatched chick among the eggs in the chamber.',52]
  ],
  transmitter: [
    ['radio-remote','Joystick transmitter','ESP32-S3 · OLED diagnostics','Handheld perfboard transmitter with two joysticks, two rotary encoders and a live OLED readout.',85],
    ['radio-config','Joystick transmitter','LoRa module setup','Close view of the transmitter with the E220 radio settings on its display.',52],
    ['transmitter-test','Joystick transmitter','Workbench test','The assembled transmitter and antenna in front of a serial monitor.',76]
  ],
  bench: [
    ['test-bench','Water meter test bench','Two parallel test lines','Yellow water meters mounted in two rows on an aluminium test frame.',50],
    ['bench-rails','Water meter test bench','Meter mounting rails','An angled view along the mounting rails toward the pipework.',56],
    ['meter-detail','Water meter test bench','Inline connections','A top view showing the pipe sections between adjacent meters.',49],
    ['meter-row','Water meter test bench','Meter alignment','A row of Aegir water meters fitted between the guide rails.',58],
    ['test-lab','Water meter test bench','Calibration lab','The complete lab with meter rails, water tanks and pipework.',65]
  ],
  drone: [
    ['quadcopter','Quadcopter assembly','Motors and propellers','A quadcopter frame on the workbench with four motors, magenta propellers and an electronic speed controller.',52]
  ],
  pcb: [
    ['custom-pcb','Custom PCB','Bare board · microSD footprint','Purple circuit board before assembly, with labelled pads for a microSD module, power and programming.',50]
  ],
  controller: [
    ['motor-driver','Motor controller','ESP32 · IBT-2 driver','An ESP32 board wired to an IBT-2 motor driver inside the enclosure.',53],
    ['controller-case','Motor controller','Switches and terminals','Closed white enclosure with two toggle switches, a power lead and an opening for the terminal block.',45]
  ]
}

function photoPath(file){
  return 'photos/' + (file.includes('.') ? file : file+'.webp')
}
