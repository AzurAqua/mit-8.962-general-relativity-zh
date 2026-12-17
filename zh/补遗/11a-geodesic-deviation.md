# 11a｜第 11 讲补遗：再谈测地线偏离

[课程目录](../../README.md) · [原文 PDF](https://web.mit.edu/sahughes/www/8.962/SP2020/geodesic_deviation.pdf)

一次 Zoom 授课时，有人问起第 11 讲测地线偏离计算中的一步，特别是讲义第 4 页底部分离矢量导数的边界条件。在考虑如何回答时，我意识到整个推导都值得梳理一下。原意是先精确写出某些项，再在以某一事件为中心的局域洛伦兹系（LLF）中完成大部分计算。

这里重做整个计算。先给出不对参考系作特殊假设的形式推导，再回到以局域洛伦兹系为中心的算法，重做第 11 讲的计算。前者完全严格，不作近似或特殊假设。后者应当更有助于理解物理。它也说明如何在特定参考系中计算，再用张量形式表达结果。依据“在一个参考系中成立的张量等式，在所有参考系中都成立”，就可以断定所得表达式普遍有效。（这里两种算法的结果也确实相同。）

## 一、形式推导

考虑时空中由两个参数描述的一族测地线 $x^\alpha(\lambda,s)$。沿每条测地线，$\lambda$ 是仿射参数。因此 $u^\alpha(s)=(\partial x^\alpha/\partial\lambda)_s$ 是标号为 $s$ 的测地线的切矢量。若取固有时为 $\lambda$，则 $u^\alpha$ 就是通常的四速度。

参数 $s$ 描述相邻测地线的间隔。矢量 $Y^\alpha(\lambda)=(\partial x^\alpha/\partial s)_\lambda$ 从测地线 $s$ 上仿射参数为 $\lambda$ 的事件指向测地线 $s+ds$ 上同一参数值的事件。

> 第 11 讲用 $\xi^\alpha$ 表示此量。这里换了符号，因为 $\vec\xi$ 也代表基林矢量，在线性化引力一讲中还用 $\xi^\alpha$ 表示无穷小坐标变换的生成元。字母 $\xi$ 身兼太多职了！

注意

$$
u^\beta\nabla_\beta Y^\mu=\frac{\partial^2x^\mu}{\partial\lambda\,\partial s}
+\Gamma^\mu{}_{\beta\nu}u^\beta Y^\nu,\qquad
Y^\beta\nabla_\beta u^\mu=\frac{\partial^2x^\mu}{\partial s\,\partial\lambda}
+\Gamma^\mu{}_{\beta\nu}Y^\beta u^\nu.
$$

偏导可交换，联络对第二、第三个指标（两个下标）对称，哑指标可以改名，故 $u^\beta\nabla_\beta Y^\mu=Y^\beta\nabla_\beta u^\mu$。现在求分离矢量的协变加速度：

$$
\begin{aligned}
\frac{D^2Y^\mu}{d\lambda^2}
&\equiv u^\alpha\nabla_\alpha(u^\beta\nabla_\beta Y^\mu)\\
&=u^\alpha\nabla_\alpha(Y^\beta\nabla_\beta u^\mu)\\
&=(u^\alpha\nabla_\alpha Y^\beta)(\nabla_\beta u^\mu)+u^\alpha Y^\beta\nabla_\alpha\nabla_\beta u^\mu\\
&=(u^\alpha\nabla_\alpha Y^\beta)(\nabla_\beta u^\mu)+u^\alpha Y^\beta(\nabla_\beta\nabla_\alpha u^\mu+R^\mu{}_{\nu\alpha\beta}u^\nu)\\
&=(u^\alpha\nabla_\alpha Y^\beta)(\nabla_\beta u^\mu)+Y^\beta\nabla_\beta(u^\alpha\nabla_\alpha u^\mu)\\
&\quad -(Y^\beta\nabla_\beta u^\alpha)(\nabla_\alpha u^\mu)+R^\mu{}_{\nu\alpha\beta}u^\nu u^\alpha Y^\beta\\
&=R^\mu{}_{\nu\alpha\beta}u^\nu u^\alpha Y^\beta.
\end{aligned}
$$

第一行实质上是定义。第二行用上面的恒等式，第三行展开 $\nabla_\alpha$ 的作用，第四行用对易关系 $[\nabla_\alpha,\nabla_\beta]u^\mu=R^\mu{}_{\nu\alpha\beta}u^\nu$。接着用

$$
u^\alpha(\nabla_\beta W_\alpha{}^\mu)=\nabla_\beta(u^\alpha W_\alpha{}^\mu)-(\nabla_\beta u^\alpha)W_\alpha{}^\mu,\qquad W_\alpha{}^\mu=\nabla_\alpha u^\mu.
$$

对倒数第二步，利用上述恒等式并重命名哑指标，右边第一、第三项大小相等、符号相反。第二项因 $u^\mu$ 是测地线切矢量而为零。末行给出分离矢量的协变加速度，就是测地线偏离方程。

## 二、在局域洛伦兹系中计算

考虑两条邻近的测地线，都以 $\lambda$ 为仿射参数。第一条沿曲线 $x^\alpha(\lambda)$，切矢量为 $u^\alpha=dx^\alpha/d\lambda$。第二条沿 $z^\alpha(\lambda)$，切矢量为 $v^\alpha=dz^\alpha/d\lambda$。令 $Y^\alpha=z^\alpha-x^\alpha$，它从第一条线上参数为 $\lambda$ 的事件指向第二条线上同一参数值的事件。

在以第一条线上 $\lambda=\lambda_0$ 处事件 $A$ 为中心的局域洛伦兹系中展开所有重要几何量。设 $A'$ 为第二条线上对应事件。假定两事件足够接近，两切矢量在 $\lambda_0$ 处平行，稍后再定量说明。需要的度规和联络为

$$
g_{\mu\nu}|_A=\eta_{\mu\nu},\quad g_{\mu\nu}|_{A'}=\eta_{\mu\nu},\quad
\Gamma^\mu{}_{\alpha\beta}|_A=0,\quad
\Gamma^\mu{}_{\alpha\beta}|_{A'}=Y^\gamma(\partial_\gamma\Gamma^\mu{}_{\alpha\beta})|_A.
$$

第一条测地线在 $A$ 处的方程，以及第二条在 $A'$ 处的相应方程为

$$
\left.\frac{d^2x^\mu}{d\lambda^2}\right|_A=0,\qquad
\left.\frac{d^2z^\mu}{d\lambda^2}\right|_{A'}+
(\Gamma^\mu{}_{\alpha\beta}v^\alpha v^\beta)|_{A'}=0.
$$

综合以上定义和假设，后一式可写为

$$
\left.\frac{d^2z^\mu}{d\lambda^2}\right|_{A'}=-Y^\gamma(\partial_\gamma\Gamma^\mu{}_{\alpha\beta}u^\alpha u^\beta)|_A.\tag{1}
$$

这里用了 $v^\alpha=u^\alpha$，它来自两切矢量在 $\lambda_0$ 处平行的要求。为此需要从 $A'$ 平行移动到 $A$，但在局域洛伦兹系中这一移动是平凡的。

> 至少保留到有关量的一阶时如此。若平行移动时保留全部项，会多出一个 $\Gamma^2$ 阶的项。计算结束时，依据使用局域洛伦兹系的假设将其舍去。

第二条测地线方程减去第一条，得到

$$
\frac{d^2Y^\mu}{d\lambda^2}=-\partial_\gamma\Gamma^\mu{}_{\alpha\beta}u^\alpha u^\beta Y^\gamma.
$$

以下略去 $A$ 和 $A'$ 标记，所有量均在 $A$ 处求值。这个加速度方程用的是 $d/d\lambda=u^\alpha\partial_\alpha$。为便于改写成正确的张量形式，要用 $D/d\lambda=u^\alpha\nabla_\alpha$ 表示。先看分离矢量的“速度”方程：

$$
\frac{DY^\mu}{d\lambda}=u^\alpha\nabla_\alpha Y^\mu=\frac{dY^\mu}{d\lambda}+\Gamma^\mu{}_{\alpha\beta}Y^\alpha u^\beta.
$$

身处局域洛伦兹系，或许你很想马上把联络置零。请再求一次导数后才这样做，因为联络在这个系中的斜率非零，这一点很重要。

$$
\begin{aligned}
\frac{D^2Y^\mu}{d\lambda^2}
&=u^\gamma\nabla_\gamma\left(\frac{dY^\mu}{d\lambda}+\Gamma^\mu{}_{\alpha\beta}Y^\alpha u^\beta\right)\\
&=\frac{d^2Y^\mu}{d\lambda^2}+u^\gamma\Gamma^\mu{}_{\gamma\nu}\frac{dY^\nu}{d\lambda}
+(u^\gamma\nabla_\gamma\Gamma^\mu{}_{\alpha\beta})u^\beta Y^\alpha\\
&\quad+\Gamma^\mu{}_{\alpha\beta}(u^\gamma\nabla_\gamma u^\beta)Y^\alpha
+\Gamma^\mu{}_{\alpha\beta}u^\beta(u^\gamma\nabla_\gamma Y^\alpha)\\
&=\frac{d^2Y^\mu}{d\lambda^2}+\partial_\gamma\Gamma^\mu{}_{\alpha\beta}u^\beta u^\gamma Y^\alpha+O(\Gamma^2).
\end{aligned}
$$

末行进入事件 $A$ 附近的局域洛伦兹系，用了 $u^\alpha$ 沿测地线运动以及 $dY^\mu/d\lambda=v^\mu-u^\mu=0$。最后代入先前求得的二阶导数：

$$
\begin{aligned}
\frac{D^2Y^\mu}{d\lambda^2}
&=\partial_\gamma\Gamma^\mu{}_{\alpha\beta}u^\beta u^\gamma Y^\alpha-\partial_\gamma\Gamma^\mu{}_{\alpha\beta}u^\alpha u^\beta Y^\gamma\\
&=(\partial_\gamma\Gamma^\mu{}_{\alpha\beta}-\partial_\alpha\Gamma^\mu{}_{\beta\gamma})u^\beta u^\gamma Y^\alpha\\
&=R^\mu{}_{\beta\gamma\alpha}u^\beta u^\gamma Y^\alpha.
\end{aligned}
$$

第一行到第二行重命名了哑指标。第三行认出这一联络导数组合就是局域洛伦兹系中的黎曼曲率。除哑指标选取不同外，结果与形式推导完全相同。

第二种算法突出显示，度规的二阶项通过联络的一阶修正使邻近测地线彼此偏离。这正是潮汐效应的特征。两位相隔很近的自由落体观测者所体验的“自由下落”略有不同，因此测地线会偏离。
