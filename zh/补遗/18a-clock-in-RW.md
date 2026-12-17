# 18a｜第 18 讲补遗：在罗伯逊–沃克时空中读取远方的钟

[课程目录](../../README.md) · [原文 PDF](https://web.mit.edu/sahughes/www/8.962/SP2020/clock_in_RW.pdf)

在几次通过 Zoom 讲授宇宙学的课上，有人问，我们怎么知道宇宙学距离上的钟在我们看来会“走慢”？我们似乎都“知道”，远方钟上的时间间隔 $\Delta t$，在地球上测得应为 $\Delta t_z=(1+z)\Delta t$。怎样证明这一点？

先把罗伯逊–沃克线元写成

$$
ds^2=-dt^2+a^2(t)R_0^2[d\chi^2+S_k(\chi)d\Omega^2].
$$

注意，$t$ 是这一时空中**所有**共动观测者的固有时。在这套坐标中，共动观测者的四速度分量为 $u^\alpha=(dt/d\tau,d\chi/d\tau,d\theta/d\tau,d\phi/d\tau)=(1,0,0,0)$。我在一次 Zoom 讨论中可能对时间坐标的性质说过与此矛盾的话。如果说过，那是我说错了。实际上，只要度规满足 $g_{tt}=-1$ 且 $g_{ti}=0$，坐标 $t$ 就是该时空中共动观测者的固有时。

现在设径向坐标 $\chi_e$ 处有一只钟。钟在 $t=t_{e1}$ 和 $t=t_{e2}$ 发出光子，分别携带这两个时刻的钟面图像。两次发射相隔 $\Delta t_e=t_{e2}-t_{e1}$。光子沿径向向内传播到 $\chi=0$，分别在 $t_{m1}$ 和 $t_{m2}$ 被探测到。我们要计算在 $\chi=0$ 测得的时间间隔 $\Delta t_m=t_{m2}-t_{m1}$。

两个光子都沿零测地线传播，满足 $0=-dt^2+a^2(t)R_0^2d\chi^2$，即

$$
R_0\,d\chi=-dt/a(t).
$$

负号对应径向向内的轨迹。对第一个光子有

$$
0-R_0\chi_e=-\int_{t_{e1}}^{t_{m1}}\frac{dt}{a(t)}.
$$

对第二个光子有

$$
0-R_0\chi_e=-\int_{t_{e2}}^{t_{m2}}\frac{dt}{a(t)}.
$$

由于 $\chi$ 是共动径向坐标，两个光子都从同一个 $\chi=\chi_e$ 发出，在同一个 $\chi=0$ 处被探测到。两式左边相同，令右边相等，整理得

$$
\begin{aligned}
0&=\int_{t_{e2}}^{t_{m2}}\frac{dt}{a(t)}-\int_{t_{e1}}^{t_{m1}}\frac{dt}{a(t)}\\
&=\int_{t_{m1}}^{t_{m2}}\frac{dt}{a(t)}-\int_{t_{e1}}^{t_{e2}}\frac{dt}{a(t)}.
\end{aligned}
$$

第二行用微积分基本定理重新安排了积分限。若 $\Delta t_e$ 和 $\Delta t_m$ 都远小于尺度因子 $a(t)$ 发生显著变化的时间尺度，就可写成

$$
0=\frac{\Delta t_m}{a(t_m)}-\frac{\Delta t_e}{a(t_e)}.
$$

这里用了 $a(t_e)\equiv a(t_{e1})\simeq a(t_{e2})$，对 $a(t_m)$ 也作同样处理。取观测时刻为现在，使 $a(t_m)=1$，就得到

$$
\Delta t_m=\frac{\Delta t_e}{a(t_e)}=[1+z(t_e)]\Delta t_e.
$$

因此，宇宙学距离上一只钟的时间间隔 $\Delta t_e$ 经红移后，我们测得的是 $\Delta t_m=(1+z)\Delta t_e$。
