// 비트맵을 활용한 중복 없는 정수 집합 처리 예시

// 1. 문제
// 0부터 9억 9,999만 9,999까지의 정수 중에서
// 랜덤한 정수가 있는데(중복 가능) 이 정수 집합을
// 중복 없이, 오름차순으로 등장한 숫자만 출력하고 싶음

// 0부터 9억 9,999만 9,999까지의 정수를 처리하기 위해
// 10억이라는 정수를 담을 수 있는 메모리를 할당

// 10억
const N = 1000000000;

// 비트맵 배열 생성 (1비트당 하나의 정수 표현)
// 8비트 = 1바이트
// [0][0][0][0][0][0][0][0]
//  7  6  5  4  3  2  1  0
// Unit8Array = 8자리
const bitmap = new Uint8Array(Math.ceil(N / 8));
// Math.ceil(n/8)로 10억을 8로 나누어 몇개의 8비트맵이 필요한지 계산 (메모리 할당)

function setBit(idx) {
  bitmap[Math.floor(idx / 8)] |= 1 << idx % 8;
}

function getBit(idx) {
  return (bitmap[Math.floor(idx / 8)] & (1 << idx % 8)) !== 0;
}

// 예시 입력 처리
const inputNumbers = [5, 3, 7, 3, 1, 5];
inputNumbers.forEach(setBit);

// 정렬된 결과 출력
for (let i = 0; i < N; i++) {
  if (getBit(i)) {
    console.log(i);
  }
}
