import "./index.css";

function App() {
	return (
		<>
			{/* navbar */}
			<nav className="flex justify-around items-center px-[170px] py-[53px]">
				<div id="home" className="flex gap-[50px] text-[#fff]">
					<a href="#">Home</a>
					<a href="#">About</a>
					<a href="#">Menu</a>
					<a href="#">Reservation</a>
				</div>
				<img src="../public/assets/Logo (2).png" alt="" />
				<div id="home2" className="flex gap-[50px] text-[#fff]">
					<a href="#">Pages</a>
					<a href="#">Shop</a>
					<a href="#">Contact</a>
					<div id="searc" className="flex gap-[50px]">
						<img src="../public/assets/search (1).png" alt="" />
						<img src="../public/assets/search (1).png" alt="" />
					</div>
				</div>
			</nav>
			{/* navbar */}
			{/* header */}
			<header>
				<div id="hea-text" className="px-[230px] py-[150px]">
					<h1 className="text-[72px] text-[white] font-bold font-['Righteous']">
						Enjoy Your <br /> Morning Coffee.
					</h1>
					<p className="text-[20px] text-[#FFFFFFCC] mt-[32px] font-[500]">
						The coofee is brewed by fist roasting the green coffee <br /> beans over hot coals in brazier. given to Opportunity
					</p>
					<div id="btn" className="mt-[60px]">
						<button>Test Coffee</button>
					</div>
				</div>
			</header>
			{/* header */}

			{/* cards */}
			<div id="cards" className="flex justify-between items-center px-[275px] gap-[39px] mt-[140px]">
				<div id="card">
					<h4 className="text-[#fff] text-[24px] font-bold font-['Righteous']">
						<span>01</span> Best Coffee Flavour
					</h4>
					<img src="../public/assets/Rectangle 4 (4).png" className="mt-[24px]" alt="" />
				</div>
				<div id="card">
					<h4 className="text-[#fff] text-[24px] font-bold font-['Righteous']">
						<span>02</span> Best Coffee Flavour
					</h4>
					<img src="../public/assets/Rectangle 4 (5).png" className="mt-[24px]" alt="" />
				</div>
				<div id="card">
					<h4 className="text-[#fff] text-[24px] font-bold font-['Righteous']">
						<span>03</span> Best Coffee Flavour
					</h4>
					<img src="../public/assets/Rectangle 4 (6).png" className="mt-[24px]" alt="" />
				</div>
			</div>
			{/* cards */}

			{/* our */}
			<div id="our" className="flex justify-between items-center px-[230px] mt-[140px] gap-[39px]">
				<div id="div1" className="flex flex-col gap-[24px]">
					<img src="../public/assets/Rectangle 13 (1).png" alt="" />
					<img src="../public/assets/Rectangle 4 (4).png" alt="" />
				</div>
				<div id="div2">
					<img src="../public/assets/Rectangle 14 (1).png" alt="" />
				</div>
				<div id="div3" className="w-[510px] h-[635px] bg-[#1C1814] px-[56px] py-[100px]">
					<h4 className="text-[#C99E71] text-[18px] font-bold">Our history</h4>
					<h2 className="text-[48px] text-[#fff] font-bold font-['Righteous']">
						Create a <br />
						new story with us
					</h2>
					<p className="w-[398px] h-[174px] text-[#FFFFFFCC] mt-[36px]">
						mauris rhoncus in imperdiet placerat. vestibu emismd nisl suscirpit ligula volutpat, a feyguat urn maxmaus. cars massa nibhtincidunt. donec et nibh maximus, est eu, mattis nuce. preasent
						ut quam quis quam venen atis fringilla. morbi vastibulum id tells mmodo mattis. aliauam erat volutpal.
					</p>
				</div>
			</div>
			{/* our */}

			{/* pro */}
			<div id="pro" className="text-center mt-[140px]">
				<h4 className="text-[#C99E71] text-[18px] font-[600]">Popular Product</h4>
				<h2 className="text-[48px] text-[#fff] font-['Righteous'] font-[400] mt-[12px]">Coffee popular Product</h2>
			</div>
			{/* pro */}

			{/* brazil */}
			<div id="brazil" className="flex justify-between items-center px-[230px] gap-[39px] mt-[140px]">
				<div id="bra1">
					<img src="../public/assets/mockup.png" alt="" />
					<h3 className="text-[#fff] text-[24px] font-['Righteous'] mt-[34px]">brazil coffee gred</h3>
					<button className="mt-[34px]">Add to cart</button>
				</div>
				<div id="bra2">
					<img src="../public/assets/mockup.png" alt="" />
					<h4 className="text-[#C99E71] text-[16px] mt-[34px]">Coffee</h4>
					<h3 className="text-[#fff] text-[24px] font-['Righteous']">brazil coffee gred</h3>
					<h5 className="text-[#fff] text-[18px] font-[600] mt-[20px]">
						Price - <span> $320.00/</span> $358
					</h5>
				</div>
				<div id="bra3">
					<img src="../public/assets/mockup.png" alt="" />
					<h4 className="text-[#C99E71] text-[16px] mt-[34px]">Coffee</h4>
					<h3 className="text-[#fff] text-[24px] font-['Righteous']">brazil coffee gred</h3>
					<h5 className="text-[#fff] text-[18px] font-[600] mt-[20px]">
						Price - <span>$320.00/</span> $358
					</h5>
				</div>
			</div>

			<div id="btnn" className="text-center mt-[55px]">
				<button>View all product</button>
			</div>
			{/* brazil */}

			{/* buyFor */}
			<div id="buyFor" className="w-[1170px] h-[530px] bg-[#1C1814] flex items-center justify-between px-[100px] py-[100px] ml-[220px] mt-[140px]">
				<img src="../public/assets/mic.png" alt="" />
				<div id="buy1">
					<h2 className="text-[48px] text-[#fff] font-['Righteous'] font-[400]">
						Coffee <br />
						machine, buy for home
					</h2>
					<p className=" text-[#FFFFFFCC] mt-[36px]">
						mauris rhoncus in imperdiet placerat. vestibu emismd nisl suscirpit ligula <br />
						volutpat, a feyguat urn maxmaus. cars massa nibhtincidunt. donec et nib <br />
						maximus, est eu, mattis nuce. preasent ut quam quis quam venen atis fri <br />
						ngilla. morbi vastibulum id tells mmodo mattis. aliauam erat volutpal. <br />
					</p>
					<button className="mt-[36px]">Discover now</button>
				</div>
			</div>
			{/* buyFor */}

			<div id="men" className="text-center mt-[100px]">
				<h4 className="text-[#C99E71] text-[18px] font-[600]">Menu</h4>
				<h2 className="text-[48px] text-[#fff] font-['Righteous'] font-[400] mt-[12px]">Coffee popular menu</h2>
			</div>

			{/* menu */}
			<div id="menu" className="grid grid-cols-2 gap-[30px] px-[230px] mt-[100px]">
				<div id="menu1" className="w-[565px] h-[100px] border border-[#32323D] flex items-center justify-between px-[30px]">
					<img src="../public/assets/Bg (2).png" alt="" />
					<h4 className="text-[#fff] text-[24px] font-['Righteous'] font-[400]">Americano rosted gred</h4>
					<p className="text-[#C99E71] text-[18px] font-['Righteous'] font-[600] rounded-[2px]">$12:00</p>
				</div>
				<div id="menu1" className="w-[565px] h-[100px] border border-[#32323D] flex items-center justify-between px-[30px]">
					<img src="../public/assets/Bg (2).png" alt="" />
					<h4 className="text-[#fff] text-[24px] font-['Righteous'] font-[400]">Americano rosted gred</h4>
					<p className="text-[#C99E71] text-[18px] font-['Righteous'] font-[600] rounded-[2px]">$12:00</p>
				</div>
				<div id="menu1" className="w-[565px] h-[100px] border border-[#32323D] flex items-center justify-between px-[30px]">
					<img src="../public/assets/Bg (2).png" alt="" />
					<h4 className="text-[#fff] text-[24px] font-['Righteous'] font-[400]">Americano rosted gred</h4>
					<p className="text-[#C99E71] text-[18px] font-['Righteous'] font-[600] rounded-[2px]">$12:00</p>
				</div>
				<div id="menu1" className="w-[565px] h-[100px] border border-[#32323D] flex items-center justify-between px-[30px]">
					<img src="../public/assets/Bg (2).png" alt="" />
					<h4 className="text-[#fff] text-[24px] font-['Righteous'] font-[400]">Americano rosted gred</h4>
					<p className="text-[#C99E71] text-[18px] font-['Righteous'] font-[600] rounded-[2px]">$12:00</p>
				</div>
				<div id="menu1" className="w-[565px] h-[100px] border border-[#32323D] flex items-center justify-between px-[30px]">
					<img src="../public/assets/Bg (2).png" alt="" />
					<h4 className="text-[#fff] text-[24px] font-['Righteous'] font-[400]">Americano rosted gred</h4>
					<p className="text-[#C99E71] text-[18px] font-['Righteous'] font-[600] rounded-[2px]">$12:00</p>
				</div>
				<div id="menu1" className="w-[565px] h-[100px] border border-[#32323D] flex items-center justify-between px-[30px]">
					<img src="../public/assets/Bg (2).png" alt="" />
					<h4 className="text-[#fff] text-[24px] font-['Righteous'] font-[400]">Americano rosted gred</h4>
					<p className="text-[#C99E71] text-[18px] font-['Righteous'] font-[600] rounded-[2px]">$12:00</p>
				</div>
				<div id="menu1" className="w-[565px] h-[100px] border border-[#32323D] flex items-center justify-between px-[30px]">
					<img src="../public/assets/Bg (2).png" alt="" />
					<h4 className="text-[#fff] text-[24px] font-['Righteous'] font-[400]">Americano rosted gred</h4>
					<p className="text-[#C99E71] text-[18px] font-['Righteous'] font-[600] rounded-[2px]">$12:00</p>
				</div>
				<div id="menu1" className="w-[565px] h-[100px] border border-[#32323D] flex items-center justify-between px-[30px]">
					<img src="../public/assets/Bg (2).png" alt="" />
					<h4 className="text-[#fff] text-[24px] font-['Righteous'] font-[400]">Americano rosted gred</h4>
					<p className="text-[#C99E71] text-[18px] font-['Righteous'] font-[600] rounded-[2px]">$12:00</p>
				</div>
			</div>
			{/* menu */}

			<div id="men" className="text-center mt-[100px]">
				<h4 className="text-[#C99E71] text-[18px] font-[600]">Menu</h4>
				<h2 className="text-[48px] text-[#fff] font-['Righteous'] font-[400] mt-[12px]">Coffee popular menu</h2>
			</div>

			{/* john */}
			<div id="john" className="flex items-center justify-between mt-[100px] px-[230px] gap-[40px]">
				<div id="cards" className="w-[565px] h-[305px] bg-[#1C1814] flex items-center justify-between px-[30px]">
					<img src="../public/assets/Rectangle 30 (1).png" alt="" />
					<p className="text-[#FFFFFFCC] text-[16px] font-['Righteous'] font-[400]">
						Education WP is a special build for effective <br />
						education & Learning Management System <br /> site. Education WP is the next generation & <br /> one of the best education WordPress themes <br /> which all the strength of eLearning WP..
					</p>
				</div>
				<div id="cards" className="w-[565px] h-[305px] bg-[#1C1814] flex items-center justify-between px-[30px]">
					<img src="../public/assets/Rectangle 30 (1).png" alt="" />
					<p className="text-[#FFFFFFCC] text-[16px] font-['Righteous'] font-[400]">
						Education WP is a special build for effective <br />
						education & Learning Management System <br /> site. Education WP is the next generation & <br /> one of the best education WordPress themes <br /> which all the strength of eLearning WP..
					</p>
				</div>
			</div>
			<div id="men" className="text-center mt-[100px]">
				<h4 className="text-[#C99E71] text-[18px] font-[600]">Menu</h4>
				<h2 className="text-[48px] text-[#fff] font-['Righteous'] font-[400] mt-[12px]">Coffee popular menu</h2>
			</div>
			{/* john */}

			{/* More */}
			<div id="more" className="flex items-center justify-between mt-[100px] px-[230px] gap-[40px]">
				<div>
					<img src="../public/assets/image (6).png" alt="" />
					<h5 className="text-[18px] text-[#FFFFFFCC] font-[500] mt-[20px]">
						<span>By:</span> rasaline
					</h5>
					<h3 className="text-[20px] text-[white] font-['Righteous'] font-[400] mt-[16px]">Ideal cocktails from barmen....</h3>
					<p className="text-[#C99E71] text-[16px] font-['Righteous'] font-[600] mt-[30px]">Read More</p>
				</div>
				<div>
					<img src="../public/assets/image (7).png" alt="" />
					<h5 className="text-[18px] text-[#FFFFFFCC] font-[500] mt-[20px]">
						<span>By:</span> rasaline
					</h5>
					<h3 className="text-[20px] text-[white] font-['Righteous'] font-[400] mt-[16px]">Ideal cocktails from barmen....</h3>
					<p className="text-[#C99E71] text-[16px] font-['Righteous'] font-[600] mt-[30px]">Read More</p>
				</div>
				<div>
					<img src="../public/assets/image (6).png" alt="" />
					<h5 className="text-[18px] text-[#FFFFFFCC] font-[500] mt-[20px]">
						<span>By:</span> rasaline
					</h5>
					<h3 className="text-[20px] text-[white] font-['Righteous'] font-[400] mt-[16px]">Ideal cocktails from barmen....</h3>
					<p className="text-[#C99E71] text-[16px] font-['Righteous'] font-[600] mt-[30px]">Read More</p>
				</div>
			</div>
			{/* More */}

			{/* footer */}
			<footer className="flex items-center justify-between mt-[140px] px-[230px]">
				<div>
					<img src="../public/assets/Logo (2).png" alt="" />
				</div>
				<div className="flex gap-[30px] text-[white]">
					<a href="#">Home</a>
					<a href="#">Rerervation</a>
					<a href="#">Menu</a>
					<a href="#">About</a>
					<a href="#">Pages</a>
					<a href="#">Shop</a>
					<a href="#">Blogs</a>
				</div>
				<div>
					<form>
						<input type="email" className="px-[20px] py-4 rounded-[50px] bg-[#1C1814]" placeholder="Enter your email" />
					</form>
				</div>
			</footer>

			<div className="text-center mt-[100px] w-[100%] h-[90px] bg-[#1C1814]">
				<h4 className="text-[#FFFFFF] text-[14px] font-[600] pt-[30px]">e-Tennis © 2021. All rights reserved.</h4>
			</div>
			{/* footer */}
		</>
	);
}

export default App;
