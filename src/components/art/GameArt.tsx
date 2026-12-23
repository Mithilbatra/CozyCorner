import type { ReactNode } from "react";
import { ChessPiece } from "@/games/chess/ChessPiece";
import { PlayingCard } from "@/games/crazy-eights/PlayingCard";
import { PEOPLE } from "@/games/guess-who/people";
import { Portrait } from "@/games/guess-who/Portrait";
import { HandSign } from "@/games/rock-paper-scissors/HandSign";
import { Avatar } from "./Avatar";
import { Token } from "./Token";

/** Box covers, one per game slug. Parts marked `lift` perk up when the box is hovered. */
const COVERS: Record<string, ReactNode> = {
  chess: (
    <>
      <path d="M0 118h240v42H0z" fill="#fff6e2" />
      <path d="M0 118h40v21H0zM80 118h40v21H80zM160 118h40v21h-40zM40 139h40v21H40zM120 139h40v21h-40zM200 139h40v21h-40z" fill="#6f9160" />
      <circle cx="120" cy="66" r="52" fill="#fff6e2" opacity=".55" />
      <ChessPiece type="p" color="b" x={8} y={66} width={64} height={64} />
      <ChessPiece type="p" color="w" x={172} y={70} width={64} height={64} />
      <g className="lift"><ChessPiece type="n" color="w" x={36} y={18} width={112} height={112} /></g>
      <ChessPiece type="k" color="b" x={104} y={24} width={108} height={108} />
    </>
  ),
  "connect-4": (
    <>
      <path d="M0 132h240v28H0z" fill="#c4933a" opacity=".45" />
      <g className="lift"><Token seat={0} x={123} y={-4} width={34} height={34} /></g>
      <path d="M36 140l-10 14M204 140l10 14" stroke="#3f7099" strokeWidth="9" strokeLinecap="round" />
      <rect x="28" y="34" width="184" height="112" rx="14" fill="#5f92bd" />
      <rect x="28" y="34" width="184" height="106" rx="14" fill="#7fafd6" />
      {Array.from({ length: 15 }, (_, i) => {
        const [x, y] = [37 + (i % 5) * 35, 38 + Math.floor(i / 5) * 34];
        const seat = ["", "", "", "", "", "", "0", "1", "0", "", "0", "1", "0", "1", "1"][i];
        return seat === "" ? (
          <circle key={i} cx={x + 14} cy={y + 15} r="14" fill="#4f82ab" />
        ) : (
          <g key={i}>
            <circle cx={x + 14} cy={y + 15} r="14" fill={seat === "0" ? "#e58b7f" : "#f7da8c"} />
            <circle cx={x + 14} cy={y + 15} r="8.5" fill="none" stroke={seat === "0" ? "#b9574f" : "#c4933a"} strokeWidth="2" opacity=".7" />
          </g>
        );
      })}
    </>
  ),
  "tic-tac-toe": (
    <>
      <rect x="54" y="10" width="140" height="140" rx="8" fill="#e3c9b2" transform="rotate(4 124 80)" />
      <rect x="50" y="8" width="140" height="140" rx="8" fill="#fffaf0" transform="rotate(-3 120 78)" />
      <g transform="rotate(-3 120 78)" fill="none" strokeLinecap="round">
        <path d="M97 24c-2 40 1 70 0 108M143 24c2 40-2 72 1 108M64 55c40 2 76-2 112 1M64 101c42-2 74 2 112-1" stroke="#46332c" strokeWidth="5" />
        <path d="M70 29l18 18M88 29L70 47M111 68l18 18M129 68l-18 18M153 110l18 18M171 110l-18 18" stroke="#b9574f" strokeWidth="7" />
        <circle cx="161" cy="38" r="10" stroke="#3f7099" strokeWidth="7" /> <circle cx="79" cy="118" r="10" stroke="#3f7099" strokeWidth="7" />
      </g>
      <g className="lift"><path d="M206 38l14 9-40 66-15 8 1-17z" fill="#f4cf74" /><path d="M166 104l-1 17 15-8c-3-6-8-8-14-9z" fill="#f3dcc0" /><path d="M166 114l-1 7 6-3z" fill="#46332c" /><path d="M206 38l14 9 5-9c2-4-10-12-14-8z" fill="#e58b7f" /></g>
    </>
  ),
  checkers: (
    <>
      <path d="M0 118h240v42H0z" fill="#fff6e2" />
      <path d="M0 118h40v21H0zM80 118h40v21H80zM160 118h40v21h-40zM40 139h40v21H40zM120 139h40v21h-40zM200 139h40v21h-40z" fill="#8d7ab8" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path d={`M36 ${100 - i * 20}v14a38 13 0 0 0 76 0v-14z`} fill="#3f7099" /> <ellipse cx="74" cy={100 - i * 20} rx="38" ry="13" fill="#7fafd6" />
          <ellipse cx="74" cy={100 - i * 20} rx="25" ry="8" fill="none" stroke="#3f7099" strokeWidth="2.5" opacity=".5" />
        </g>
      ))}
      <path d="M126 108v14a38 13 0 0 0 76 0v-14z" fill="#b9574f" /> <ellipse cx="164" cy="108" rx="38" ry="13" fill="#e58b7f" />
      <g className="lift">
        <path d="M126 84v14a38 13 0 0 0 76 0V84z" fill="#b9574f" /> <ellipse cx="164" cy="84" rx="38" ry="13" fill="#e58b7f" />
        <path d="M142 80l-7-36 18 14 11-22 11 22 18-14-7 36c-6 6-38 6-44 0z" fill="#ffd76a" stroke="#a87a2a" strokeWidth="4" strokeLinejoin="round" />
      </g>
    </>
  ),
  reversi: (
    <>
      <path d="M18 0h204v160H18z" fill="#86a877" />
      <path d="M18 53h204M18 107h204M69 0v160M120 0v160M171 0v160" stroke="#577a4b" strokeWidth="4" />
      <Token seat={1} x={23} y={6} width={41} height={41} /> <Token seat={0} x={74} y={6} width={41} height={41} />
      <Token seat={0} x={74} y={60} width={41} height={41} /> <Token seat={1} x={125} y={113} width={41} height={41} />
      <Token seat={0} x={176} y={113} width={41} height={41} /> <Token seat={1} x={23} y={113} width={41} height={41} />
      <g className="lift"><ellipse cx="146" cy="82" rx="12" ry="25" fill="#3f7099" /> <ellipse cx="141" cy="80" rx="11" ry="25" fill="#e58b7f" /></g>
      <path d="M168 56q12 22 2 44M176 100l-7 2-2-8" fill="none" stroke="#fffaf0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  "dots-and-boxes": (
    <>
      <path d="M20 0h200v160H20z" fill="#fffaf0" />
      <path d="M48 24h48v56H48z" fill="#e58b7f" opacity=".6" /> <path d="M96 80h48v56H96z" fill="#7fafd6" opacity=".6" />
      <Avatar id="bear" x={54} y={34} width={36} height={36} /> <Avatar id="frog" x={102} y={90} width={36} height={36} />
      <g strokeWidth="8" strokeLinecap="round"><path d="M48 24h48v56H48zM48 80v56" fill="none" stroke="#b9574f" /><path d="M96 80h48v56H96zM144 24h48v56" fill="none" stroke="#3f7099" /></g>
      <path className="lift" d="M144 80h48" stroke="#c4933a" strokeWidth="8" strokeLinecap="round" />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={48 + (i % 4) * 48} cy={24 + Math.floor(i / 4) * 56} r="8" fill="#46332c" />)}
    </>
  ),
  battleship: (
    <>
      <circle cx="194" cy="34" r="17" fill="#fbd45f" />
      <path d="M22 44a13 13 0 0 1 24-6 11 11 0 0 1 18 7 8 8 0 0 1 0 15H26a8 8 0 0 1-4-16z" fill="#fffaf0" />
      <g className="lift">
        <path d="M96 52h52v28H96z" fill="#fffaf0" /> <path d="M136 52h12v28h-12z" fill="#e8dac1" /> <path d="M110 26h20v26h-20z" fill="#e58b7f" /> <path d="M110 32h20v7h-20z" fill="#fffaf0" />
        <circle cx="108" cy="66" r="5" fill="#6695b8" /> <circle cx="124" cy="66" r="5" fill="#6695b8" />
        <path d="M160 66h38v8h-38z" fill="#6b57a3" /> <path d="M148 62h18v18h-18z" fill="#8d7ab8" />
        <path d="M34 78h176c-4 26-16 42-34 42H72C50 120 38 104 34 78z" fill="#a994d6" /> <path d="M34 78h176l-3 12H36z" fill="#d1c5ea" />
        <circle cx="86" cy="102" r="5" fill="#fffaf0" /> <circle cx="112" cy="102" r="5" fill="#fffaf0" /> <circle cx="138" cy="102" r="5" fill="#fffaf0" />
      </g>
      <path d="M0 116q15-12 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0v44H0z" fill="#6695b8" />
      <path d="M0 134q15-12 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0v26H0z" fill="#4f82ab" />
    </>
  ),
  nim: (
    <>
      <path d="M0 132h240v28H0z" fill="#c4933a" opacity=".45" />
      {[52, 84, 116, 188].map((x, i) => (
        <g key={x} transform={`rotate(${[-4, 3, -2, 5][i]} ${x} 90)`}>
          <rect x={x - 6} y="40" width="13" height="106" rx="3" fill="#e3bd93" /> <rect x={x + 2} y="40" width="5" height="106" rx="2" fill="#bd8f64" />
          <ellipse cx={x} cy="36" rx="11" ry="16" fill="#cf5f58" /> <ellipse cx={x - 3} cy="31" rx="3" ry="5" fill="#fff" opacity=".45" />
        </g>
      ))}
      <g className="lift">
        <rect x="146" y="30" width="13" height="106" rx="3" fill="#e3bd93" /> <rect x="154" y="30" width="5" height="106" rx="2" fill="#bd8f64" />
        <path d="M152 0c10 12 16 20 14 32a14 14 0 0 1-28 0c-1-8 4-12 6-18 3 3 4 5 4 8 4-6 5-14 4-22z" fill="#ee9040" /> <path d="M153 18c5 6 7 11 6 17a7 7 0 0 1-14 0c0-6 6-9 8-17z" fill="#ffd76a" />
      </g>
    </>
  ),
  "memory-match": (
    <>
      <g transform="rotate(-13 60 90)"><rect x="24" y="34" width="72" height="96" rx="12" fill="#8d7ab8" stroke="#fffaf0" strokeWidth="6" /><rect x="44" y="64" width="32" height="32" rx="9" fill="#fffaf0" /><circle cx="53" cy="73" r="3.5" fill="#8d7ab8" /><circle cx="67" cy="87" r="3.5" fill="#8d7ab8" /><circle cx="60" cy="80" r="3.5" fill="#8d7ab8" /></g>
      <g transform="rotate(12 184 90)"><rect x="148" y="34" width="72" height="96" rx="12" fill="#b8d5e9" stroke="#fffaf0" strokeWidth="6" /><Avatar id="penguin" x={156} y={54} width={56} height={56} /></g>
      <g className="lift"><rect x="82" y="22" width="76" height="102" rx="12" fill="#b8d5e9" stroke="#fffaf0" strokeWidth="6" /><Avatar id="penguin" x={90} y={44} width={60} height={60} /></g>
    </>
  ),
  mastermind: (
    <>
      <rect x="26" y="14" width="188" height="50" rx="16" fill="#b4505a" />
      {[0, 1, 2, 3].map((i) => <text key={i} x={56 + i * 43} y="51" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="34" fill="#fffaf0">?</text>)}
      <rect x="26" y="74" width="188" height="72" rx="16" fill="#fffaf0" />
      {[["#e58b7f", "#b9574f"], ["#f4cf74", "#b98427"], ["#7fafd6", "#3f7099"], ["#9dc087", "#5d7f4f"]].map(([fill, edge], i) => (
        <g key={fill} className={i === 2 ? "lift" : undefined}><circle cx={52 + i * 34} cy="113" r="14" fill={edge} /><circle cx={52 + i * 34} cy="109" r="14" fill={fill} /><path d={`M${44 + i * 34} 106a9 9 0 0 1 9-7`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" /></g>
      ))}
      <g fill="none" stroke="#b4505a" strokeWidth="4"><circle cx="186" cy="102" r="5" fill="#b4505a" /><circle cx="201" cy="102" r="5" fill="#b4505a" /><circle cx="186" cy="118" r="5" /><circle cx="201" cy="118" r="2" stroke="#d8c5b0" /></g>
    </>
  ),
  mancala: (
    <>
      <path d="M0 128h240v32H0z" fill="#c4933a" opacity=".45" />
      <rect x="10" y="46" width="220" height="96" rx="34" fill="#946239" /> <rect x="10" y="40" width="220" height="94" rx="34" fill="#c08d5f" />
      <g fill="#8f5f39"><rect x="20" y="54" width="28" height="66" rx="14" /><rect x="192" y="54" width="28" height="66" rx="14" />{[0, 1, 2, 3].map((i) => <g key={i}><ellipse cx={70 + i * 33.5} cy="67" rx="14" ry="13" /><ellipse cx={70 + i * 33.5} cy="107" rx="14" ry="13" /></g>)}</g>
      {[[64, 64, 0], [75, 71, 1], [101, 66, 2], [138, 70, 3], [131, 63, 0], [170, 67, 4], [66, 110, 4], [76, 104, 2], [104, 107, 1], [99, 101, 3], [34, 72, 0], [30, 86, 3], [38, 98, 1], [33, 109, 2], [206, 80, 4], [202, 94, 2], [210, 106, 0]].map(([x, y, c]) => <Pebble key={`${x}${y}`} x={x} y={y} c={c} />)}
      <g className="lift"><Pebble x={137} y={88} c={4} /><Pebble x={150} y={40} c={1} /><Pebble x={163} y={18} c={0} /></g>
    </>
  ),
  gomoku: (
    <>
      <rect x="28" y="-20" width="184" height="200" fill="#e8c48f" />
      <path d="M28 20h184M28 50h184M28 80h184M28 110h184M28 140h184M60 0v160M90 0v160M120 0v160M150 0v160M180 0v160" stroke="#8a5f3a" strokeWidth="2.5" />
      {[[60, 20, 1], [90, 50, 1], [120, 80, 1], [150, 110, 1], [90, 20, 0], [120, 50, 0], [90, 80, 0], [150, 80, 0], [120, 110, 0], [60, 110, 0]].map(([x, y, black]) => <Go key={`${x}-${y}`} x={x} y={y} black={!!black} />)}
      <g className="lift"><circle cx="180" cy="140" r="19" fill="none" stroke="#e8a92f" strokeWidth="5" /><Go x={180} y={140} black /></g>
    </>
  ),
  sos: (
    <>
      <rect x="46" y="8" width="148" height="148" rx="8" fill="#fffaf0" transform="rotate(-3 120 80)" />
      <g transform="rotate(-3 120 80)">
        <path d="M95 14v136M145 14v136M52 57h136M52 107h136" stroke="#46332c" strokeWidth="3" opacity=".25" />
        <g fontFamily="var(--font-display)" fontWeight="700" fontSize="46" fill="#46332c" textAnchor="middle"><text x="70" y="50">S</text><text x="120" y="99">O</text><text x="170" y="149">S</text><text x="170" y="50" opacity=".45">O</text><text x="70" y="149" opacity=".45">S</text></g>
        <path className="lift" d="M62 26L178 142" stroke="#b9574f" strokeWidth="8" strokeLinecap="round" opacity=".85" />
      </g>
    </>
  ),
  "pig-dice": (
    <>
      <path d="M0 124h240v36H0z" fill="#c47770" opacity=".45" />
      <Avatar id="pig" x={14} y={20} width={128} height={128} />
      <g transform="rotate(-9 174 106)"><Cube x={144} y={76} pips={[0, 2, 4, 6, 8]} /></g>
      <g className="lift"><g transform="rotate(14 186 42)"><Cube x={160} y={14} pips={[4]} /></g></g>
    </>
  ),
  "rock-paper-scissors": (
    <>
      <circle cx="120" cy="86" r="70" fill="#fffaf0" opacity=".5" />
      <g transform="rotate(-14 52 100)"><HandSign hand="rock" seat={0} x={6} y={46} width={92} height={101} /></g>
      <g transform="rotate(14 190 100)"><HandSign hand="scissors" seat={0} x={144} y={46} width={92} height={101} /></g>
      <g className="lift"><HandSign hand="paper" seat={1} x={66} y={14} width={110} height={121} /></g>
    </>
  ),
  pentago: (
    <>
      <circle cx="120" cy="80" r="74" fill="#fffaf0" opacity=".45" />
      <Block x={42} y={4} marbles="0 1 010 " /> <Block x={42} y={84} marbles=" 10 0  1" /> <Block x={122} y={84} marbles="0 1 0   1" />
      <g className="lift"><g transform="rotate(16 159 41)"><Block x={122} y={4} marbles="1 0 1 0  " /></g></g>
      <path d="M208 26c14 10 18 26 12 42M225 58l-6 11-9-8" fill="none" stroke="#b9574f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  ludo: (
    <>
      <g transform="rotate(-5 120 80)">
        <rect x="36" y="-4" width="168" height="168" rx="14" fill="#fffaf0" />
        <rect x="42" y="2" width="62" height="62" rx="10" fill="#b9cfa9" /> <rect x="136" y="2" width="62" height="62" rx="10" fill="#7fafd6" /> <rect x="42" y="96" width="62" height="62" rx="10" fill="#e58b7f" /> <rect x="136" y="96" width="62" height="62" rx="10" fill="#f7da8c" />
        <path d="M104 2v156M120 2v156M136 2v156M42 64h156M42 80h156M42 96h156M104 18h32M104 34h32M104 50h32M104 110h32M104 126h32M104 142h32M58 64v32M74 64v32M90 64v32M152 64v32M168 64v32M184 64v32" stroke="#46332c" strokeWidth="1.5" opacity=".3" />
        <path d="M104 64h32l-16 16z" fill="#7fafd6" /> <path d="M104 96h32l-16-16z" fill="#e58b7f" /> <path d="M104 64v32l16-16z" fill="#b9cfa9" /> <path d="M136 64v32l-16-16z" fill="#f7da8c" />
        <Token seat={1} x={149} y={14} width={36} height={36} /> <Token seat={0} x={48} y={104} width={27} height={27} /> <Token seat={0} x={72} y={126} width={27} height={27} />
      </g>
      <g className="lift"><Token seat={0} x={84} y={58} width={42} height={42} /></g>
    </>
  ),
  "shut-the-box": (
    <>
      <path d="M0 128h240v32H0z" fill="#6b57a3" opacity=".3" />
      <rect x="18" y="66" width="204" height="74" rx="12" fill="#a07046" /> <rect x="27" y="76" width="186" height="54" rx="7" fill="#b9cfa9" />
      <g fontFamily="var(--font-display)" fontWeight="700" fontSize="28" fill="#46332c" textAnchor="middle">
        {[["1", "#e58b7f"], ["2", "#f7da8c"], ["", ""], ["4", "#a9cbe6"], ["5", "#fffaf0"]].map(([n, fill], i) => n ? <g key={i}><rect x={29 + i * 37} y="22" width="33" height="52" rx="7" fill={fill} /><text x={45.5 + i * 37} y="58">{n}</text></g> : <rect key={i} x={29 + i * 37} y="62" width="33" height="14" rx="4" fill="#d0a374" />)}
      </g>
      <g transform="translate(46 80) scale(.72) rotate(-8 30 30)"><Cube x={0} y={0} pips={[0, 8, 4]} /></g>
      <g className="lift"><g transform="translate(136 74) scale(.72) rotate(12 30 30)"><Cube x={0} y={0} pips={[0, 2, 3, 5, 6, 8]} /></g></g>
    </>
  ),
  hangman: (
    <>
      <path d="M16 40q10-14 24-6 12-12 24 2 14 2 10 14H18q-10-2-2-10z" fill="#fffaf0" opacity=".7" /> <path d="M176 26q8-12 20-5 10-8 18 3 12 2 8 12h-44q-8-3-2-10z" fill="#fffaf0" opacity=".7" />
      <g className="lift">
        {[[88, 44, "#f4cf74", "#b98427"], [152, 44, "#9dc087", "#5d7f4f"], [120, 28, "#e58b7f", "#b9574f"]].map(([x, y, fill, edge]) => (
          <g key={x}><path d={`M${x} ${Number(y) + 24}L120 88`} stroke="#46332c" strokeWidth="1.6" opacity=".6" /><path d={`M${Number(x) - 5} ${Number(y) + 29}h10l-5-7z`} fill={edge as string} /><ellipse cx={x} cy={y} rx="20" ry="25" fill={fill as string} stroke={edge as string} strokeWidth="2" /><path d={`M${Number(x) - 11} ${Number(y) - 5}q1-10 8-12`} fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity=".7" /></g>
        ))}
        <g stroke="#46332c" strokeWidth="4" strokeLinecap="round" fill="none"><path d="M104 98L120 86l16 12M111 124v9M129 124v9" /></g>
        <rect x="100" y="92" width="40" height="35" rx="11" fill="#fff8ea" stroke="#dfb98f" strokeWidth="2.5" /> <circle cx="112" cy="107" r="3" fill="#43302b" /> <circle cx="128" cy="107" r="3" fill="#43302b" /> <path d="M116 114q4 4 8 0" fill="none" stroke="#43302b" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <g fontFamily="var(--font-display)" fontWeight="700" fontSize="24" fill="#46332c" textAnchor="middle"><text x="42" y="150">P</text><text x="198" y="150">P</text></g>
      <path d="M28 155h28M68 155h28M108 155h28M146 155h28M184 155h28" stroke="#46332c" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  "crazy-eights": (
    <>
      <path d="M0 132h240v28H0z" fill="#c47770" opacity=".4" />
      <g transform="rotate(-24 80 150)"><PlayingCard card={12} x={40} y={36} width={80} height={112} /></g>
      <g transform="rotate(22 160 150)"><PlayingCard card={23} x={120} y={36} width={80} height={112} /></g>
      <g className="lift"><PlayingCard card={7} x={76} y={18} width={88} height={123} /></g>
    </>
  ),
  backgammon: (
    <>
      <rect x="14" y="-12" width="212" height="184" rx="12" fill="#8f5f39" /> <path d="M24 -2h90v164H24zM126 -2h90v164h-90z" fill="#f3e2c4" />
      {[0, 1, 2].flatMap((i) => [24, 126].map((x) => <g key={`${x}${i}`}><path d={`M${x + i * 30} -2h30l-15 72z`} fill={i % 2 ? "#c98f7f" : "#9dbb8a"} /><path d={`M${x + i * 30} 162h30l-15-72z`} fill={i % 2 ? "#9dbb8a" : "#c98f7f"} /></g>))}
      <Token seat={1} x={26} y={2} width={27} height={27} /> <Token seat={1} x={26} y={28} width={27} height={27} /> <Token seat={1} x={26} y={54} width={27} height={27} /> <Token seat={0} x={188} y={130} width={27} height={27} /> <Token seat={0} x={188} y={104} width={27} height={27} /> <Token seat={0} x={158} y={130} width={27} height={27} />
      <g transform="translate(74 86) scale(.78) rotate(-10 30 30)"><Cube x={0} y={0} pips={[0, 2, 3, 5, 6, 8]} /></g>
      <g className="lift"><g transform="translate(122 44) scale(.78) rotate(13 30 30)"><Cube x={0} y={0} pips={[0, 2, 3, 5, 6, 8]} /></g></g>
    </>
  ),
  "nine-mens-morris": (
    <>
      <rect x="42" y="2" width="156" height="156" rx="12" fill="#ecd0a4" />
      <g fill="none" stroke="#7a5233" strokeWidth="3.5" strokeLinejoin="round"><path d="M58 18h124v124H58zM79 39h82v82H79zM100 60h40v40h-40zM120 18v42M120 100v42M58 80h42M140 80h42" /></g>
      <path d="M58 18h124" stroke="#e8a92f" strokeWidth="9" strokeLinecap="round" />
      {[[58, 142], [79, 121], [120, 121], [182, 80], [161, 39]].map(([x, y], i) => <Token key={i} seat={i % 2 ? 0 : 1} x={x - 13} y={y - 13} width={26} height={26} />)}
      <Token seat={0} x={45} y={5} width={26} height={26} /> <Token seat={0} x={107} y={5} width={26} height={26} />
      <g className="lift"><Token seat={0} x={166} y={2} width={32} height={32} /></g>
    </>
  ),
  "guess-who": (
    <>
      <g transform="rotate(-9 50 90)"><Face who={0} x={12} y={34} /></g> <g transform="rotate(9 190 90)"><Face who={6} x={160} y={34} /></g>
      <g className="lift"><Face who={11} x={78} y={14} size={84} /></g>
      <circle cx="176" cy="30" r="19" fill="#b9574f" /> <text x="176" y="42" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="31" fill="#fffaf0">?</text>
    </>
  ),
  "word-duel": (
    <>
      {["TULIP", "SLIDE", "DUELS"].map((word, row) => [...word].map((letter, i) => {
        const [fill, ink] = { h: ["#6f9160", "#fffaf0"], n: ["#f7da8c", "#46332c"], m: ["#d9c5bd", "#46332c"] }[["mhnmm", "nnmnn", "hhhhh"][row][i] as "h" | "n" | "m"];
        const tile = <g key={`${row}${i}`}><rect x={24 + i * 39} y={13 + row * 46} width="36" height="40" rx="7" fill={fill} /><text x={42 + i * 39} y={42 + row * 46} textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="25" fill={ink}>{letter}</text></g>;
        return row === 2 ? <g key={`${row}${i}`} className={i % 2 ? undefined : "lift"}>{tile}</g> : tile;
      }))}
    </>
  ),
  categories: (
    <>
      <rect x="74" y="12" width="136" height="146" rx="8" fill="#a9c6dc" transform="rotate(5 142 85)" /> <rect x="70" y="8" width="136" height="150" rx="8" fill="#fffaf0" transform="rotate(3 138 83)" />
      <g transform="rotate(3 138 83)"><path d="M112 40h80M112 68h80M112 96h80M112 124h80" stroke="#7fafd6" strokeWidth="2.5" opacity=".7" /><g fill="none" stroke="#46332c" strokeWidth="4" strokeLinecap="round"><path d="M114 34q6-9 12 0t12 0 12 0 12 0M114 62q5-8 10 0t10 0 10 0M114 90q6-9 12 0t12 0 12 0" /></g><path d="M82 32l6 6 10-12M82 60l6 6 10-12M82 88l6 6 10-12" fill="none" stroke="#6f9160" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="90" cy="118" r="7" fill="none" stroke="#b9574f" strokeWidth="4" /></g>
      <g className="lift"><g transform="rotate(-9 52 76)"><rect x="18" y="45" width="68" height="68" rx="15" fill="#8d3c46" /><rect x="18" y="40" width="68" height="68" rx="15" fill="#b4505a" /><text x="52" y="93" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="53" fill="#fffaf0">B</text></g></g>
    </>
  ),
  "trivia-duel": (
    <>
      <path d="M0 130h240v30H0z" fill="#c4933a" opacity=".4" />
      <Avatar id="owl" x={8} y={44} width={100} height={100} />
      <g className="lift"><path d="M112 20h98a14 14 0 0 1 14 14v44a14 14 0 0 1-14 14h-70l-26 20 4-20h-6a14 14 0 0 1-14-14V34a14 14 0 0 1 14-14z" fill="#fffaf0" /><text x="161" y="79" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="62" fill="#b9574f">?!</text></g>
      {[["#e58b7f", 128], ["#9dc087", 156], ["#7fafd6", 184], ["#b7a5e0", 212]].map(([fill, x], i) => <g key={x}><circle cx={x} cy="133" r="12" fill={fill as string} /><text x={x} y="139" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="15" fill="#46332c">{"ABCD"[i]}</text></g>)}
    </>
  ),
};

function Face({ who, x, y, size = 68 }: { who: number; x: number; y: number; size?: number }) {
  return <g><rect x={x} y={y} width={size} height={size * 1.28} rx="9" fill="#fffaf0" /><rect x={x + 5} y={y + 5} width={size - 10} height={size - 10} rx="6" fill="#f7da8c" /><Portrait person={PEOPLE[who]} x={x + 5} y={y + 5} width={size - 10} height={size - 10} /><path d={`M${x + size * 0.28} ${y + size * 1.12}h${size * 0.44}`} stroke="#46332c" strokeWidth="5" strokeLinecap="round" opacity=".5" /></g>;
}

/** A Pentago block. One character per hole: 0, 1 or a space. */
function Block({ x, y, marbles }: { x: number; y: number; marbles: string }) {
  return <g><rect x={x} y={y + 3} width="74" height="74" rx="11" fill="#6b57a3" /><rect x={x} y={y} width="74" height="74" rx="11" fill="#a896d1" />{Array.from({ length: 9 }, (_, i) => <g key={i}><circle cx={x + 15 + (i % 3) * 22} cy={y + 15 + Math.floor(i / 3) * 22} r="9" fill="#6f5d9b" />{(marbles[i] ?? " ") !== " " && <Token seat={marbles[i] === "1" ? 1 : 0} x={x + 6.5 + (i % 3) * 22} y={y + 6.5 + Math.floor(i / 3) * 22} width={17} height={17} />}</g>)}</g>;
}

function Pebble({ x, y, c }: { x: number; y: number; c: number }) {
  const [fill, edge] = [["#e58b7f", "#b9574f"], ["#7fafd6", "#3f7099"], ["#f4cf74", "#b98427"], ["#9dc087", "#5d7f4f"], ["#b7a5e0", "#6b57a3"]][c];
  return <g><circle cx={x} cy={y + 1.5} r="7.5" fill={edge} /><circle cx={x} cy={y} r="7" fill={fill} /><path d={`M${x - 4} ${y - 1}a4.5 4.5 0 0 1 4-4`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" /></g>;
}

function Go({ x, y, black }: { x: number; y: number; black: boolean }) {
  return <g><circle cx={x} cy={y + 2} r="14" fill={black ? "#2f252b" : "#c9b594"} /><circle cx={x} cy={y} r="13.5" fill={black ? "#4e4048" : "#fffaf0"} /><path d={`M${x - 8} ${y - 3}a9 9 0 0 1 8-7`} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity={black ? 0.4 : 0.9} /></g>;
}

/** A die, 60 across. Pips are numbered 0–8 like a phone keypad. */
function Cube({ x, y, pips }: { x: number; y: number; pips: number[] }) {
  return <g><rect x={x} y={y + 5} width="60" height="60" rx="14" fill="#d8c3a2" /><rect x={x} y={y} width="60" height="60" rx="14" fill="#fffaf0" />{pips.map((p) => <circle key={p} cx={x + 15 + (p % 3) * 15} cy={y + 15 + Math.floor(p / 3) * 15} r={pips.length === 1 ? 8 : 5.5} fill={pips.length === 1 ? "#b4505a" : "#46332c"} />)}</g>;
}

export const GameArt = ({ slug, className }: { slug: string; className?: string }) => (
  <svg viewBox="0 0 240 160" className={`rounded-2xl ${className ?? ""}`} aria-hidden>
    {COVERS[slug]}
  </svg>
);
