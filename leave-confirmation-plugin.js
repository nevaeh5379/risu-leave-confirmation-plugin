//@name Leave Confirmation
//@display-name 나가기 전 확인
//@version 1.0
//@description 페이지를 떠나거나 닫기 전에 확인 메시지를 표시합니다. 실수로 창을 닫는 것을 방지합니다.

// 다른 플러그인과의 충돌을 방지하기 위한 안전장치 (원본 플러그인 예시에서 가져옴)
if (globalThis.__pluginApis__ && globalThis.__pluginApis__.setArg) {
    const originalSetArg = globalThis.__pluginApis__.setArg;
    globalThis.__pluginApis__.setArg = function (arg, value) {
        if (typeof arg !== 'string') {
            console.warn('Leave Confirmation: A plugin called setArg with an invalid argument. Crash prevented. Arg:', arg);
            return;
        }
        return originalSetArg.call(this, arg, value);
    };
}

(async () => {
    // 플러그인 API에서 언로드 함수를 가져옵니다.
    const { onUnload } = globalThis.__pluginApis__;

    // 페이지를 떠나기 전에 실행될 이벤트 핸들러 함수
    const handleBeforeUnload = (event) => {
        // 표준에 따라 preventDefault()를 호출해야 합니다.
        event.preventDefault();
        
        // 브라우저가 사용자에게 보여줄 확인 메시지를 설정합니다.
        // 참고: 대부분의 최신 브라우저는 보안상의 이유로 이 커스텀 메시지를 보여주지 않고,
        // "이 사이트를 나가시겠습니까? 변경사항이 저장되지 않을 수 있습니다."와 같은 기본 메시지를 표시합니다.
        // 이 값을 설정하는 것 자체가 확인창을 띄우는 역할을 합니다.
        event.returnValue = '정말로 이 페이지를 떠나시겠습니까?';
        return event.returnValue;
    };

    // 'beforeunload' 이벤트에 우리가 만든 핸들러를 등록합니다.
    window.addEventListener('beforeunload', handleBeforeUnload);

    // 플러그인이 언로드될 때 실행될 정리(cleanup) 함수를 등록합니다.
    // 이것은 매우 중요합니다! 플러그인을 비활성화했을 때 이벤트 리스너가 계속 남아있는 것을 방지합니다.
    onUnload(() => {
        // 등록했던 이벤트 핸들러를 제거합니다.
        window.removeEventListener('beforeunload', handleBeforeUnload);
        
        // 콘솔에 언로드 메시지를 출력하여 확인을 돕습니다.
        console.log('Leave Confirmation 플러그인이 언로드되었습니다.');
    });

    // 콘솔에 로드 완료 메시지를 출력합니다.
    console.log('Leave Confirmation 플러그인이 로드되었습니다.');
})();