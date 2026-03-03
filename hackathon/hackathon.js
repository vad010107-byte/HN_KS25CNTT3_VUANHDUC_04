

const valiDation = ["Pop", "Rap", "Ballad", "Rock", "Electronic", "Indie"];

let playlist = [
  { id: "S001", title: "Nơi này có Anh", artist: "Sơn Tùng MTP", genre: "Pop", duration: 235 },
  { id: "S002", title: "See You Again", artist: "Wiz Khalifa", genre: "Rap", duration: 229 },
  { id: "S003", title: "Bắc Bling", artist: "Adele", genre: "Ballad", duration: 12 },
  { id: "S004", title: "Believer", artist: "Imagine Dragons", genre: "Rock", duration: 24 },
  { id: "S005", title: "Faded", artist: "Alan Walker", genre: "Electronic", duration: 212 }
];
//case 1
function displayPlaylist() {
  if (playlist.length === 0) {
 console.log("Playlist đang trống.");
 return;
  }

  playlist.forEach(song => {
 console.log(`${song.id} | ${song.title} - ${song.artist} | ${song.genre} | ${song.duration} giây`);
  });
}
//case 2
function addSong() {
const id = prompt("Nhập ID:");
const title = prompt("Nhập title:");
const artist = prompt("Nhập artist:");
const genre = prompt("Nhập genre:");
const duration = parseInt(prompt("Nhập duration (giây):"));
  if (playlist.some(song => song.id === id)) {
     alert("ID đã tồn tại, vui lòng chọn ID khác.");
    return;
  }

  if (playlist.some(song =>
    song.title.toLowerCase()===title.toLowerCase()&&
    song.artist.toLowerCase() === artist.toLowerCase()
  )
){
 alert("Bài hát này đã có trong playlist.");
    return;
  }
  if (!Number.isInteger(duration) || duration <= 0) {
    alert("Thời lượng phải là số nguyên và lớn hơn 0.");
    return;
}
if(!v.includes(genre)) {
     alert("Thể loại không hợp lệ.");
    return;
}

playlist.push({ id, title, artist, genre, duration });
alert(`Đã thêm bài hát: ${title} - ${artist} vào playlist!`);
}
//case 3
function deleteSong() {
  const title = prompt("Nhập id cần xóa:");
  const index = playlist.findIndex(song => song.id.toLowerCase() === title.toLowerCase());

  if (index === -1) {
    alert(`Bài hát ${title} không có trong playlist.`);
    return;
  }

  const confirmDelete = confirm("Bạn có chắc chắn muốn xóa không?");

  if (confirmDelete) {
    playlist.splice(index, 1);
    alert(`Đã xóa bài hát ${title} thành công!`);
  } else {
    alert("Đã hủy thao tác xóa.");
  }
}
//case 4
function updateSong() {
  const title = prompt("Nhập title cần cập nhật:");
  const song = playlist.find(s => s.title.toLowerCase() === title.toLowerCase());

  if (!song) {
    console.log(`Bài hát ${title} không có trong playlist!`);
    return;
  }

  const newDuration = prompt("Nhập duration mới (bỏ trống nếu không đổi):");
  const newGenre = prompt("Nhập genre mới (bỏ trống nếu không đổi):");

  if (newDuration) {
    const durationInt = parseInt(newDuration);
    if (!Number.isInteger(durationInt) || durationInt <= 0) {
      console.log("Thời lượng phải là số nguyên và lớn hơn 0.");
      return;
    }
    song.duration = durationInt;
  }

  if (newGenre) {
    if (!VALID_GENRES.includes(newGenre)) {
      console.log("Thể loại không hợp lệ...");
      return;
    }
    song.genre = newGenre;
  }

  console.log(`Đã cập nhật bài hát: ${song.title} - ${song.artist}`);
}
//casw 5
function searchSong() {
  const choice = prompt("1. Tìm theo title\n2. Tìm theo artist");

  switch (choice) {
    case "1":
      const title = prompt("Nhập title:");
      const song = playlist.find(s => s.title.toLowerCase() === title.toLowerCase());
      if (!song) {
        console.log(`Không tìm thấy bài hát nào có tiêu đề ${title}.`);
      } else {
        console.log(`Bài hát tìm thấy: ${song.title} - ${song.artist}, ${song.genre}, ${song.duration} giây`);
      }
      break;

    case "2":
      const artist = prompt("Nhập artist:");
      const songs = playlist.filter(s => s.artist.toLowerCase() === artist.toLowerCase());
    if (songs.length === 0) {
        console.log(`Không có bài hát nào của nghệ sĩ ${artist}.`);
      }else {
     songs.forEach(song => {
          console.log(`${song.title} | ${song.genre} | ${song.duration} giây`);
      });
      }
      break;

    default:
      console.log("Lựa chọn không hợp lệ.");
  }
}

//case 7
function musicTrend() {
const genreCount = {};

  playlist.forEach(song => {
 genreCount[song.genre] = (genreCount[song.genre] || 0) + 1;
  });

let maxGenre = "";
let maxCount = 0;

  for (let genre in genreCount) {
    if (genreCount[genre] > maxCount) {
      maxCount = genreCount[genre];
      maxGenre = genre;
    }
  }

  console.log(`Thể loại phổ biến nhất hiện tại: ${maxGenre} (${maxCount} bài)`);

  if (maxGenre === "Pop" || maxGenre === "Rap") {
    console.log("Playlist đang rất 'mainstream'!");
}else if (maxGenre === "Indie" || maxGenre === "Rock") {
   console.log("Playlist có gu riêng đấy!");
}else {
console.log("Playlist đang cân bằng tốt!");
 }
}

let choice;

do {
  choice = prompt(`
========= MENU =========
1. Hiển thị playlist
2. Thêm bài hát
3. Xóa bài hát
4. Cập nhật bài hát
5. Tìm kiếm bài hát
6. Tính tổng thời lượng
7. Xác định trend nhạc
8. Tính tổng thời lượng playlist
9. Sắp xếp Playlist theo thời lượng
0. Thoát
Chọn chức năng:
`);

  switch (choice) {
case "1":
    displayPlaylist();
     break;
case "2":
     addSong();
      break;
 case "3":
     deleteSong();
   break;
 case "4":
   updateSong();
        break;
 case "5":
    searchSong();
      break;
 case "6":
 alert("...")
  break;
 case "7":
 musicTrend();
break;
    case"8":
    alert("...")
     case"9":
     alert("....")
    case "0":
      console.log("Thoát chương trình.");
      break;
    default:
      console.log("Lựa chọn không hợp lệ!");
  }

} while (choice !== "0");