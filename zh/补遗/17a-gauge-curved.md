# 17a｜第 17 讲补遗：弯曲背景上的规范变换

[课程目录](../../README.md) · [原文 PDF](https://web.mit.edu/sahughes/www/8.962/SP2020/gauge_curved.pdf)

本页配合第 17 讲第 4 页的“广义规范变换”讨论。先考虑一个时空，把度规写成背景 $\hat g_{\alpha\beta}$ 加上微扰 $h_{\alpha\beta}$，各量都用坐标 $x^\gamma$ 表示。我们希望改用新坐标 $y^\gamma$，它与 $x^\gamma$ 相差无穷小位移 $\xi^\gamma$：

$$
x^\alpha=y^\alpha-\xi^\alpha(y^\gamma).
$$

在这个坐标变换下，度规按下式变换：

$$
g_{\alpha\beta}(y^\gamma)=g_{\gamma\delta}(x^\gamma)
\frac{\partial x^\gamma}{\partial y^\alpha}
\frac{\partial x^\delta}{\partial y^\beta}.
$$

现在展开：

$$
\begin{aligned}
g_{\alpha\beta}(y^\gamma)
&=(\hat g_{\gamma\delta}+h_{\gamma\delta})
(\delta^\gamma{}_\alpha-\partial_\alpha\xi^\gamma)
(\delta^\delta{}_\beta-\partial_\beta\xi^\delta)\\
&=\hat g_{\alpha\beta}+h_{\alpha\beta}-\hat g_{\gamma\beta}\partial_\alpha\xi^\gamma
-\hat g_{\alpha\delta}\partial_\beta\xi^\delta+O[h\,\partial\xi,(\partial\xi)^2]\\
&=\hat g_{\alpha\beta}+h_{\alpha\beta}
-\hat g_{\gamma\beta}(\hat\nabla_\alpha\xi^\gamma-\xi^\delta\hat\Gamma^\gamma{}_{\alpha\delta})
-\hat g_{\alpha\delta}(\hat\nabla_\beta\xi^\delta-\xi^\gamma\hat\Gamma^\delta{}_{\beta\gamma})\\
&=\hat g_{\alpha\beta}+h_{\alpha\beta}-\hat\nabla_\alpha\xi_\beta-\hat\nabla_\beta\xi_\alpha
+\xi^\gamma(\hat\Gamma_{\beta\alpha\gamma}+\hat\Gamma_{\alpha\beta\gamma})\\
&=\hat g_{\alpha\beta}+h_{\alpha\beta}-\hat\nabla_\alpha\xi_\beta-\hat\nabla_\beta\xi_\alpha
+\xi^\gamma\partial_\gamma\hat g_{\alpha\beta}.
\end{aligned}
$$

从第四行到第五行用了克里斯托费尔符号的定义。末行中的背景仍是旧坐标 $x^\gamma$ 的函数。我们希望改写成新坐标 $y^\gamma$ 的函数：

$$
\begin{aligned}
\hat g_{\alpha\beta}(x^\gamma)&=\hat g_{\alpha\beta}(y^\gamma-\xi^\gamma)\\
&=\hat g_{\alpha\beta}(y^\gamma)-\xi^\gamma\partial_\gamma\hat g_{\alpha\beta}.
\end{aligned}
$$

注意，微扰也可这样展开，即 $h_{\alpha\beta}(x^\gamma)=h_{\alpha\beta}(y^\gamma-\xi^\gamma)=h_{\alpha\beta}(y^\gamma)-\xi^\gamma\partial_\gamma h_{\alpha\beta}$。因此 $h_{\alpha\beta}(x^\gamma)$ 等于 $h_{\alpha\beta}(y^\gamma)$ 加上二阶小量，后者略去。把 $\hat g_{\alpha\beta}(x^\gamma)$ 的结果代回 $g_{\alpha\beta}(y^\gamma)$，得到

$$
g_{\alpha\beta}(y^\gamma)=\hat g_{\alpha\beta}+h_{\alpha\beta}-\hat\nabla_\alpha\xi_\beta-\hat\nabla_\beta\xi_\alpha,
$$

由此读出

$$
h_{\alpha\beta}\longrightarrow h_{\alpha\beta}-\hat\nabla_\alpha\xi_\beta-\hat\nabla_\beta\xi_\alpha.
$$
