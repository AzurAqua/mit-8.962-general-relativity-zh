# 21a｜第 21 讲补遗：将热力学第一定律用于多方模型

[课程目录](../../README.md) · [原文 PDF](https://web.mit.edu/sahughes/www/8.962/SP2020/first_law_polytrope.pdf)

课上我讲过，如何将热力学第一定律 $dU=-P\,dV$ 与用静能密度表示的多方压强定律 $P=K\rho_0^\Gamma$ 结合起来，建立静能密度与能量密度 $\rho$ 之间的简单关系。课堂讲义略去的细节比我希望的多。这份补遗把细节展开，也取代我先前发布的一份有误的笔记。

关键在于设想一个参考体积 $V$，其中的静能为 $m_0$，能量为 $m$。于是 $\rho_0=m_0/V$，$\rho=m/V$。用这些变量表示，参考体积为 $V=m_0/\rho_0$，其中的能量为 $U=\rho V=m_0\rho/\rho_0$。

> 译校注：原页在这两处把因子 $m_0$ 写作 $1/m_0$。由上一句的定义直接解出应为 $m_0$。下式约去固定的 $m_0$ 后与原文一致。

因此第一定律变成

$$
d\left(\frac{\rho}{\rho_0}\right)=-P\,d\left(\frac{1}{\rho_0}\right).
$$

代入 $\rho_0=(P/K)^{1/\Gamma}$，得到

$$
\begin{aligned}
d\left(\frac{\rho}{\rho_0}\right)
&=-PK^{1/\Gamma}d(P^{-1/\Gamma})
=\frac{K^{1/\Gamma}}{\Gamma}\frac{P\,dP}{P^{1+1/\Gamma}}\\
&=\frac{K^{1/\Gamma}}{\Gamma}\frac{dP}{P^{1/\Gamma}}.
\end{aligned}
$$

现在把两边对压强从零积分到 $P$。施加边界条件，在压强极低时，静能密度和能量密度相同，即当 $P\to0$ 时 $\rho\to\rho_0$。结果为

$$
\begin{aligned}
\frac{\rho}{\rho_0}-1
&=\frac{K^{1/\Gamma}}{\Gamma}\frac{\Gamma P^{1-1/\Gamma}}{\Gamma-1}
=\frac{P}{\Gamma-1}\left(\frac KP\right)^{1/\Gamma}\\
&=\frac{P}{\Gamma-1}\left(\frac1{\rho_0}\right).
\end{aligned}
$$

由此立即看出

$$
\rho=\rho_0+\frac{P}{\Gamma-1}.
$$

这就是课堂讲义中引用的结果。
