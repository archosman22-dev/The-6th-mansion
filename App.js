import React, { useMemo, useState } from "react";
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, ScrollView, StatusBar, TextInput, Alert } from "react-native";

const C = { bg:"#11100F", panel:"#1C1A18", panel2:"#25211D", line:"#40372D", gold:"#C9A66B", cream:"#E9DFCE", muted:"#928779", green:"#78977A" };
const ROOMS = [
  ["01","Grand Hall","A wide hall beneath a fading chandelier.","✦"],
  ["02","Library","Dusty shelves hide more than old books.","▤"],
  ["03","Dining Room","A long table set for an absent family.","♜"],
  ["04","West Wing","A cold corridor with locked doors.","⌁"],
  ["05","Music Room","A silent piano waits in the dark.","♫"],
  ["06","Study","The owner's desk is still untouched.","▣"],
  ["07","Conservatory","Moonlight falls through cracked glass.","❋"],
  ["08","Ballroom","Footsteps echo across the empty floor.","◇"],
  ["09","Cellar","Something is hidden beneath the house.","⌂"],
  ["10","Attic","The final stairs disappear into shadow.","⌃"]
];
const INITIAL_PLAYERS = ["You","Open slot","Open slot","Open slot","Open slot"];

function Button({title,onPress,secondary=false}) {
  return <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={[S.button,secondary&&S.secondary]}><Text style={[S.buttonText,secondary&&{color:C.cream}]}>{title}</Text></TouchableOpacity>;
}
function Header({eyebrow,title,onBack}) {
  return <View style={S.header}>{onBack&&<TouchableOpacity onPress={onBack}><Text style={S.back}>‹  BACK</Text></TouchableOpacity>}<Text style={S.eyebrow}>{eyebrow}</Text><Text style={S.heading}>{title}</Text></View>;
}

export default function App() {
  const [screen,setScreen]=useState("home");
  const [playerName,setPlayerName]=useState("Investigator");
  const [roomCode,setRoomCode]=useState("");
  const [activeRoom,setActiveRoom]=useState(0);
  const [inventory,setInventory]=useState(["Old brass token"]);
  const [clue,setClue]=useState("The sixth presence was last noticed somewhere above the ground floor.");
  const [turn,setTurn]=useState(1);
  const code=useMemo(()=> "MANS6"+Math.floor(10+Math.random()*89),[]);
  const createRoom=()=>{setRoomCode(code);setScreen("lobby");};
  const joinRoom=()=>{if(roomCode.trim().length<4){Alert.alert("Invalid code","Enter a valid room code.");return;}setScreen("lobby");};
  const solvePuzzle=()=>{setInventory(v=>v.includes("Iron key")?v:[...v,"Iron key"]);setClue("A faint draft moves behind the portraits. The target may be near the west side of the mansion.");setTurn(v=>v+1);Alert.alert("Puzzle solved","You found an Iron key and a new clue.");};

  return <SafeAreaView style={S.safe}><StatusBar barStyle="light-content" backgroundColor={C.bg}/>
    {screen==="home"&&<ScrollView contentContainerStyle={S.page}>
      <View style={S.brand}><Text style={S.brandIcon}>✦</Text></View>
      <Text style={S.kicker}>A MULTIPLAYER MYSTERY</Text><Text style={S.hero}>THE <Text style={{color:C.gold}}>6TH</Text></Text><Text style={S.subtitle}>MANSION HUNT</Text>
      <View style={S.rule}/><Text style={S.intro}>Five investigators enter.{"\n"}One presence is already inside.{"\n"}Find the sixth before it disappears.</Text>
      <View style={S.card}><Text style={S.cardLabel}>THE MANSION</Text><Text style={S.cardTitle}>10 rooms. Countless secrets.</Text><Text style={S.body}>Explore forgotten halls, solve hidden puzzles and follow the clues.</Text><View style={S.dots}>{Array.from({length:10}).map((_,i)=><View key={i} style={[S.dot,i===5&&{backgroundColor:C.gold}]}/>)}</View></View>
      <Button title="CREATE A GAME  →" onPress={createRoom}/><Button title="JOIN WITH A CODE" secondary onPress={()=>setScreen("join")}/>
      <Text style={S.version}>EARLY ACCESS  •  BUILD 0.1.0</Text>
    </ScrollView>}
    {screen==="join"&&<ScrollView contentContainerStyle={S.page}><Header eyebrow="ENTER THE MANSION" title="Join a game" onBack={()=>setScreen("home")}/>
      <Text style={S.label}>YOUR INVESTIGATOR NAME</Text><TextInput value={playerName} onChangeText={setPlayerName} placeholder="Enter a name" placeholderTextColor={C.muted} style={S.input}/>
      <Text style={S.label}>ROOM CODE</Text><TextInput value={roomCode} onChangeText={setRoomCode} autoCapitalize="characters" placeholder="e.g. MANS642" placeholderTextColor={C.muted} style={S.input}/>
      <Button title="JOIN THE HUNT  →" onPress={joinRoom}/></ScrollView>}
    {screen==="lobby"&&<ScrollView contentContainerStyle={S.page}><Header eyebrow="PRIVATE SESSION" title="Waiting room" onBack={()=>setScreen("home")}/>
      <View style={[S.card,{alignItems:"center"}]}><Text style={S.cardLabel}>SHARE THIS ROOM CODE</Text><Text style={S.roomCode}>{roomCode}</Text><Text style={S.body}>Invite four other investigators to join your hunt.</Text></View>
      <Text style={S.section}>INVESTIGATORS (1/5)</Text>{INITIAL_PLAYERS.map((p,i)=><View key={i} style={S.player}><View style={S.avatar}><Text style={{color:C.gold}}>{i+1}</Text></View><View style={{flex:1}}><Text style={S.playerName}>{i===0?playerName:p}</Text><Text style={S.playerRole}>{i===0?"HOST • INVESTIGATOR":"WAITING FOR PLAYER"}</Text></View><Text style={{color:i===0?C.green:C.muted,fontSize:10}}>{i===0?"READY":"OPEN SLOT"}</Text></View>)}
      <View style={S.note}><Text style={S.noteText}>Preview mode: other player slots are placeholders. Online multiplayer will be connected in the next milestone.</Text></View><Button title="START PREVIEW GAME  →" onPress={()=>setScreen("game")}/></ScrollView>}
    {screen==="game"&&<ScrollView contentContainerStyle={S.page}>
      <View style={S.gameTop}><View><Text style={S.eyebrow}>THE HUNT IS ON</Text><Text style={S.gameTitle}>Mansion grounds</Text></View><View style={S.turn}><Text style={{color:C.gold,fontSize:10}}>TURN {turn}</Text></View></View>
      <View style={S.status}><Text style={{color:C.green,fontSize:9}}>●  INVESTIGATION ACTIVE</Text><Text style={{color:C.muted,fontSize:9}}>LOCAL PREVIEW</Text></View>
      <Text style={S.section}>MANSION MAP</Text><View style={S.map}>{ROOMS.map((r,i)=><TouchableOpacity key={i} onPress={()=>{setActiveRoom(i);setScreen("room");}} style={S.mapRoom}><Text style={S.mapNo}>{r[0]}</Text><Text style={S.mapGlyph}>{r[3]}</Text><Text style={S.mapName}>{r[1]}</Text></TouchableOpacity>)}</View>
      <Text style={S.section}>YOUR FIELD NOTES</Text><View style={S.note}><Text style={S.noteText}>{clue}</Text></View>
      <Text style={S.section}>YOUR INVENTORY</Text><View style={S.items}>{inventory.map((v,i)=><View key={i} style={S.item}><Text style={S.itemText}>◇  {v}</Text></View>)}</View>
      <Button title="RETURN TO TITLE" secondary onPress={()=>setScreen("home")}/>
    </ScrollView>}
    {screen==="room"&&<ScrollView contentContainerStyle={S.page}><Header eyebrow={"ROOM "+ROOMS[activeRoom][0]} title={ROOMS[activeRoom][1]} onBack={()=>setScreen("game")}/>
      <View style={S.roomArt}><Text style={S.roomGlyph}>{ROOMS[activeRoom][3]}</Text><Text style={S.body}>{ROOMS[activeRoom][2]}</Text></View>
      <Text style={S.section}>WHAT WILL YOU DO?</Text><Button title="SEARCH THE ROOM" onPress={()=>Alert.alert("Room searched","You notice scratches near an old piece of furniture. A puzzle may be nearby.")}/>
      <Button title="INVESTIGATE A PUZZLE" secondary onPress={solvePuzzle}/><Button title="TRY TO CATCH THE SIXTH" secondary onPress={()=>Alert.alert("Not so fast","Gather a reliable clue before attempting to catch the target.")}/>
      <Text style={S.noteText}>Actions in this preview are local only. Shared turns and live player positions require the multiplayer backend.</Text>
    </ScrollView>}
  </SafeAreaView>;
}

const S=StyleSheet.create({
 safe:{flex:1,backgroundColor:C.bg},page:{padding:24,paddingBottom:44},
 brand:{width:58,height:58,borderWidth:1,borderColor:C.gold,borderRadius:29,alignItems:"center",justifyContent:"center",alignSelf:"center",marginTop:30,marginBottom:22},
 brandIcon:{color:C.gold,fontSize:27},kicker:{color:C.muted,letterSpacing:4,fontSize:10,textAlign:"center"},
 hero:{color:C.cream,fontSize:62,fontWeight:"800",letterSpacing:5,textAlign:"center",marginTop:10},
 subtitle:{color:C.gold,letterSpacing:7,textAlign:"center",fontSize:13,marginTop:-2},
 rule:{height:1,backgroundColor:C.line,marginVertical:26,width:"65%",alignSelf:"center"},
 intro:{color:C.cream,fontSize:17,lineHeight:29,textAlign:"center",marginBottom:28},
 card:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line,padding:20,marginBottom:22},
 cardLabel:{color:C.gold,letterSpacing:2,fontSize:10,marginBottom:10},
 cardTitle:{color:C.cream,fontSize:19,fontWeight:"700",marginBottom:7},body:{color:C.muted,fontSize:13,lineHeight:20},
 dots:{flexDirection:"row",gap:7,marginTop:20},dot:{flex:1,height:4,backgroundColor:C.line,borderRadius:2},
 button:{backgroundColor:C.gold,minHeight:52,alignItems:"center",justifyContent:"center",padding:14,marginTop:12,borderRadius:3},
 secondary:{backgroundColor:"transparent",borderWidth:1,borderColor:C.line},
 buttonText:{color:"#17130F",fontSize:12,fontWeight:"800",letterSpacing:1.5},
 version:{color:C.muted,fontSize:9,textAlign:"center",letterSpacing:2,marginTop:28},
 header:{marginTop:24,marginBottom:30},back:{color:C.gold,fontSize:11,letterSpacing:2,marginBottom:28},
 eyebrow:{color:C.gold,letterSpacing:3,fontSize:10,marginBottom:8},heading:{color:C.cream,fontSize:32,fontWeight:"700"},
 label:{color:C.muted,fontSize:10,letterSpacing:2,marginTop:18,marginBottom:8},
 input:{borderWidth:1,borderColor:C.line,color:C.cream,padding:15,fontSize:15,marginBottom:8,backgroundColor:C.panel},
 roomCode:{color:C.cream,fontSize:34,fontWeight:"800",letterSpacing:5,marginVertical:8},
 section:{color:C.gold,letterSpacing:2,fontSize:11,fontWeight:"700",marginTop:24,marginBottom:13},
 player:{flexDirection:"row",alignItems:"center",borderBottomWidth:1,borderBottomColor:C.line,paddingVertical:13,gap:13},
 avatar:{width:38,height:38,borderRadius:19,borderWidth:1,borderColor:C.gold,alignItems:"center",justifyContent:"center"},
 playerName:{color:C.cream,fontWeight:"600",fontSize:14},playerRole:{color:C.muted,fontSize:9,letterSpacing:1,marginTop:4},
 note:{backgroundColor:C.panel2,borderLeftWidth:2,borderLeftColor:C.gold,padding:15,marginTop:16},
 noteText:{color:C.muted,fontSize:12,lineHeight:19},
 gameTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:22},
 gameTitle:{color:C.cream,fontSize:25,fontWeight:"700"},turn:{borderWidth:1,borderColor:C.gold,paddingHorizontal:12,paddingVertical:7},
 status:{flexDirection:"row",justifyContent:"space-between",backgroundColor:C.panel,padding:12,marginTop:20},
 map:{flexDirection:"row",flexWrap:"wrap",gap:9},
 mapRoom:{width:"48%",minHeight:112,backgroundColor:C.panel,borderWidth:1,borderColor:C.line,padding:12},
 mapNo:{color:C.muted,fontSize:9,letterSpacing:1},mapGlyph:{color:C.gold,fontSize:21,marginTop:4},
 mapName:{color:C.cream,fontSize:12,fontWeight:"600",marginTop:7},
 items:{flexDirection:"row",flexWrap:"wrap",gap:8},item:{borderWidth:1,borderColor:C.line,padding:10},itemText:{color:C.cream,fontSize:11},
 roomArt:{minHeight:190,borderWidth:1,borderColor:C.line,backgroundColor:C.panel,alignItems:"center",justifyContent:"center",padding:24,gap:18},
 roomGlyph:{color:C.gold,fontSize:64}
});