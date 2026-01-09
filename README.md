## ☘️ 세줄하루 (Sejul Haru) - 세줄로 하루를 기록하는 일기 서비스

#### 서비스소개
일기쓰기의 분량과 형식의 부담 때문에 일기 쓰기를 포기하는 문제를 해결하기 위해 만든 3줄 제한 일기 앱입니다.
완벽한 글이 아니어도 짧은 기록을 목표 삼아, 누구나 꾸준한 기록하는 습관을 만들 수 있도록 돕습니다.

<br/>

<hr/>

### 🔍 프로젝트 개요

<b> 프로젝트명: 세줄하루</b>
<b> 플랫폼: iOS / Android</b>
<b> 기간: 2025/11/11 ~ 2025/12/31</b>

<br/>

### 📋 주요기능
#### 👤계정 관리
- 회원 가입 및 로그인 / 로그아웃
- 회원 탈퇴
- 닉네임 및 비밀번호 변경

#### 📓 일기

- 하루 일기 작성 (100자 이내)
- 날짜별 일기 조회
- 월별 일기 조회
- 일기 수정 / 삭제

####  ⏰ 알림

- 알림 허용시 매일 오후 9시 일기 작성 유도
- 사용자 설정 알림: 원하는 시간으로 변경 가능


#### ⏳ 스플래시
- 유저 인증 데이터 로딩 중 스플래시 스크린 노출


<br/>

### 🛠️ 사용스택
|카테고리|기술 및 도구|
| - | - |
<b>언어</b>|![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)|
| <b>프레임워크 및 라이브러리</b>|![React Native](https://img.shields.io/badge/react_native-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)  ![zod](https://img.shields.io/badge/zod-408AFF.svg?style=for-the-badge&logo=zod&logoColor=white)  ![React Navigation](https://img.shields.io/badge/react_navigation-673AB8.svg?style=for-the-badge&logo=reactnavigation&logoColor=white)|
 <b>상태관리</b>|![tanstack](https://img.shields.io/badge/tanstack-FF4154.svg?style=for-the-badge&logo=tanstack&logoColor=white) ![zustand](https://img.shields.io/badge/zustand-FF5500.svg?style=for-the-badge&logo=zustand&logoColor=white)| 
<b>네트워크</b>|![Axios](https://img.shields.io/badge/Axios-5A29E4.svg?style=for-the-badge&logo=Axios&logoColor=white) | 


<br/>

### ⚙️ 환경 변수 관리
개발·운영 환경에 따라 서로 다른 API Base URL 값을 안전하게 관리하기 위해, 환경별로 .env 파일을 분리하여 구성했습니다.
```
.env.development
.env.production
```


<br/>

### 🔗 폴더 구조
```
📦src
 ┣ 📂common // 전역에서 사용되는 공통 모듈
 ┃ ┣ 📂assets // Icon 리소스
 ┃ ┣ 📂components // 공통 UI 컴포넌트
 ┃ ┣ 📂hooks // 공통 커스텀 훅
 ┃ ┣ 📂libs // 라이브러리 관련 로직
 ┃ ┣ 📂types // 전역 타입 정의
 ┃ ┗ 📂utils // 공통 유틸 함수
 ┣ 📂domain // 도메인 단위 기능 구성
 ┃ ┣ 📂auth // 인증 관련 도메인
 ┃ ┃ ┣ 📂components 
 ┃ ┃ ┣ 📂forms // 로그인, 회원가입 폼
 ┃ ┃ ┣ 📂queries // react query hook
 ┃ ┃ ┣ 📂screens 
 ┃ ┃ ┗ 📂utils
 ┃ ┣ 📂diary // 다이어리 관련 도메인
 ┃ ┃ ┣ 📂components
 ┃ ┃ ┣ 📂forms
 ┃ ┃ ┣ 📂hooks
 ┃ ┃ ┣ 📂queries
 ┃ ┃ ┣ 📂screens
 ┃ ┃ ┣ 📂stores // 현재 년,월 상태관리
 ┃ ┃ ┗ 📂utils
 ┃ ┗ 📂user // 유저/설정 관련 도메인
 ┃ ┃ ┣ 📂components
 ┃ ┃ ┣ 📂queries
 ┃ ┃ ┣ 📂screens
 ┃ ┃ ┗ 📂stores
 ┣ 📂navigation // 네비게이션 설정
 ┗ 📜App.tsx
```


<br/>

### 📱 기능 소개

#### 📍스플래시 스크린

<img width="200px" src="./readme/splashScreen.gif"> 

<br/><br/>

#### 📍하루 일기 작성 (100자 이내)
- 입력 글자가 100자를 초과할 경우 제한 안내 메세지 노출

<img width="200px" src="./readme/createDiary.gif">  
<img width="200px" src="./readme/maxLength.png">  
<br/><br/>

#### 📍날짜별 일기 조회
- 날짜 선택 시 달력 하단 Preview 영역에서 해당 일기 확인
- 월 이동은 캐러셀 스와이프를 통해 가능하며, 모달을 통해 월·연도를 직접 선택 가능

<img width="200px" src="./readme/calendar.gif"> 
<img width="200px" src="./readme/changeMonth.gif"> 
<br/>
<br/>

#### 📍월별 일기 조회
<img width="200px" src="./readme/timeLine.gif"> 


<br/>
<br/>

#### 📍일기 수정 / 삭제
- 일기 화면을 탭하면 바로 수정 모드로 전환

<img width="200px" src="./readme/editDeleteDiary.gif"> 
<br/><br/>

#### 📍알림 설정
<img width="200px" src="./readme/notification.gif"> 
<br/><br/>

#### 📍개인 정보 수정 / 로그아웃 / 탈퇴
<img width="200px" src="./readme/editProfile.gif"> 

<br/>

