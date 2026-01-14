var fixedstation = ["junk", "crew", "tools", "error", "fuel", "noise", 
 "food", "broken panel", "water", "trash", "supplies", 
 "oxygen", "spare parts", "debris", "lab equipment"]

var fixedstation=["crew", "tools", "error", "fuel", "noise", 
 "food", "broken panel", "water", "trash"]

 fixedstation.slice(1,10)
 fixedstation.splice(2,1)
 fixedstation.splice(3,1)
 fixedstation.splice(4,1)
 fixedstation.pop("trash")
 fixedstation.push("supplies", "oxygen", "spare parts", "lab equipment")
 

alert(fixedstation);
