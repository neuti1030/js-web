import { typetext} from "./utils.js";


$.easing.easeout = function (x) {
    return 2 * x ** 4;
};
export function sec1_action($target, t, flag) {

    let radius = 20 + 5 * t;

    $("#menu0").css({
        transform: `translate(0,${30 * t}vh) scale(${3 * t ** 2})`,
    });

    $target.find(".others").each(function (i, el) {
        let radian = ((2 - (t * 2) / 3) * (i - 3)) / 3;

        let x = Math.sin(radian) * radius;
        let y = (-(Math.cos(radian) - 1) * radius) / (t + 2);

        $(el).css({
            "z-index": (3 - i) ** 2,
            //x함수 추종, y함수 + 진행도에 따른 상승이동
            transform: `translate(${x * 5 - 50}%, calc(${y * 10}% - ${t * 10}vh)) scale(${1 - t / 2})`,
            filter: `blur(${Math.max(0, (t - 0.3) * 5)}px)`,
        });
    });

    if (t == 1) {
        console.log(flag.scroll)
        flag.scroll.lock();
        $("#cracked").css("opacity", 1);
        $(".text-box").css("opacity", 1);
        const t0 = typetext("#text0", { text: "새로운 치킨의" });
        const t1 = typetext("#text1", { text: "'기준'" });
        t1.setCallback(() => {
            $("#title").css({ opacity: "1", transform: "translateY(0%)" });
            flag.scroll.unlock();
        });
        t0.setCallback(t1.type);
        t0.type();
        console.log("complete")
    }
}

//sec2 스크롤에 따라 crack 이 확대되고, 텍스트 추가 및 효과 추가.
export function sec2_action($target, p, flag) {
    if (p == 1) {
        $("#cracked").css("opacity", "0");
        $("#mask").addClass("first");
        
        $("#bg-mask").css("opacity", "1");
        $("#solid-mask")
            .css({ height: "100vh", opacity: 1 })
            .one("transitionend", function () {
                $(this).css({transition: "background-color 1s ease-in"  ,"background-color":"#491919"},100)
            });
    }

    let i = Math.floor(p * 3);
    if (flag.cracked !== i) {
        $("#cracked").attr("data", `images/SVG/cracked${i}.svg`);
        flag.cracked = i;
    }
}
//섹션3 배경색상변경 + 다른 메뉴 모음 + 비디오 삽입
export function sec3_action($target, p, flag) {}

/* #region 노트
    //진행이 0일때는 초기 값 v0, 진행함에 따라 인덱스에 따른 마지막 값v1 으로 보간함.t는 현재 진행율,즉 t=목표지점까지의 스크롤 진행률 보간식 v0*(1-t)+v1*t 출력 P(t)
    //진행에 따른 값의 변화를 조절하고 싶다면 t(0<=t<=1)에 대한 함수 P(t)= v0+(v1-v0)*M(t) >> M(t)는 t를 매개변수로 받는 M(0)=0,M(1)=1을 만족하는 함수 즉 M(0.4)=-1000이어도 된다.
    //복잡한 값, 변수가 2개 이상인경우 > t(진행율=getProgress함수의 출력값)를 매개 변수로 받는 별도의 함수를 작성(ex>(x(t),y(t))==복잡한 경로 )
            //결국 받는건 i와 t 그러나 진행도에 대한 결과값만 i를 넣었을 때와 동일하면된다?
            //즉 f0(i) == t=1일때 i가 f0을 추종한다. 즉 상수값을 아니 상수가 없구나 f(1,i) = i f(t,i)아니 결국 i마다 완전히 다른 궤적을 그리게 하기위해선 i에 대한 함수를 매개 변수로 받아서 매개변수 g(i,f(i)) 가 되도록해야한다? g(t)*f(i)
    타원형 배치> 원형배치인 경우라면, 삼각함수 * 반지름, 타원방정식 t가 0일때 타원방정식이도록 t가 1때 원방정식이 되도록 하는 t에 대한 함수를 매개변수로 삼는다. x = sin(t+1)*r , y = cos(t+1)*r 하지만 타원 > 원방정식이 성립해야함으로 y에 대한 방정식 으로 변경하면 x**2+(1+3t)y**2=r^2  y = ((r**2-x**2)/(1+t))**1/2 = y=r*(cos(2t)**2/(1+3t))**1/2
 #endregion */
