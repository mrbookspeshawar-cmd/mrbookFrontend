import React, { useEffect, useMemo, useRef, useState } from "react";
import Menu from "../component/menu/Menu";
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { baseurl } from "./BaseURL/BaseURL";
import review from "../Images/Group 30.png";
import axios from "axios";
import { useInfiniteQuery } from "@tanstack/react-query";
import Footer from "./Footer";

const PAGE_SIZE = 24;

const categories = [
  { value: "English books", label: "English books" },
  { value: "Urdu books", label: "Urdu books" },
  { value: "Pashto Books", label: "Pashto Books" },
  { value: "Islamic Books", label: "Islamic Books" },
  { value: "Noval books", label: "Noval books" },
  { value: "Medical Books", label: "Medical Books" },
  { value: "CSS / PMS Books", label: "CSS / PMS Books" },
  { value: "Aptitude test Books", label: "Aptitude Test Books" },
  { value: "IELTS/Toefl Books", label: "IELTS/Toefl Books" },
  { value: "Children Books", label: "Children Books" },
  { value: "Seasonal books", label: "Seasonal books" },
  { value: "new arrival", label: "New Arrival" },
];

function ProductPage() {
  const [selectedCategory, setSelectedCategory] = useState("English books");
  const loadMoreRef = useRef(null);
  const navigate = useNavigate();

  const productQuery = useInfiniteQuery({
    queryKey: ["productCatalog", selectedCategory],
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      const { data } = await axios.get(`${baseurl}/product-catalog`, {
        params: {
          category: selectedCategory,
          page: pageParam,
          limit: PAGE_SIZE,
        },
      });
      return data;
    },
    getNextPageParam: (lastPage) =>
      lastPage?.pagination?.hasMore
        ? lastPage.pagination.page + 1
        : undefined,
    staleTime: 2 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  const {
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = productQuery;

  const filteredSaleCards = useMemo(
    () => productQuery.data?.pages?.flatMap((page) => page?.data || []) || [],
    [productQuery.data]
  );

  // Fetch the next batch shortly before the user reaches the bottom.
  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasNextPage) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0]?.isIntersecting &&
          !isFetchingNextPage
        ) {
          fetchNextPage();
        }
      },
      { rootMargin: "500px" }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  ]);

  const gotoCard = (id) => {
    if (selectedCategory === "new arrival") {
      navigate(`/arrival/${id}`);
    } else {
      navigate(`/buyTittle/${id}`);
    }
  };

  const isInitialLoading =
    productQuery.isLoading ||
    (productQuery.isFetching && filteredSaleCards.length === 0);

  return (
    <>
      <Menu />
      <h1 className="text-xl font-bold items-center text-center">Products</h1>

      <div className="px-4 md:px-20 py-4 border flex justify-between">
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 text-sm md:text-base gap-y-3 font-serif font-bold gap-x-8 cursor-pointer">
          {categories.map((category) => (
            <button
              type="button"
              key={category.value}
              className={`border-2 py-1 px-4 rounded-md ${
                selectedCategory === category.value
                  ? "bg-yellow-600 text-white text-center items-center"
                  : "items-center text-center"
              }`}
              onClick={() => setSelectedCategory(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-10" />

      <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-5 md:gap-x-4 lg:gap-x-3 px-4 py-10">
        {isInitialLoading &&
          [...Array(8)].map((_, index) => (
            <div key={`skeleton-${index}`} className="animate-pulse">
              <div className="w-[200px] h-[230px] md:w-[300px] md:h-[300px] lg:w-[400px] lg:h-[400px] bg-slate-800/30 rounded" />
              <div className="mt-3 h-4 w-32 bg-slate-800/30 rounded" />
            </div>
          ))}

        {!isInitialLoading && productQuery.isError && (
          <div className="col-span-full text-center text-red-600 py-10">
            Failed to load books. Please try again.
          </div>
        )}

        {!isInitialLoading &&
          !productQuery.isError &&
          filteredSaleCards.length === 0 && (
            <div className="col-span-full text-center text-gray-600 py-10">
              No books found in this category.
            </div>
          )}

        {filteredSaleCards.map((saleItem) => (
          <div key={saleItem._id} className="w-full">
            <div className="w-full flex items-center justify-center cursor-pointer">
              <img
                src={saleItem.url}
                className="w-[200px] h-[230px] md:w-[300px] md:h-[300px] lg:w-[400px] lg:h-[400px]"
                alt={saleItem.title || "Book"}
                onClick={() => gotoCard(saleItem._id)}
              />
            </div>

            <div className="flex flex-col justify-center items-center py-2">
              <h2 className="font-semibold text-xs sm:text-xs md:text-md lg:text-xl text-center">
                {saleItem.title}
              </h2>
              <img src={review} alt="Book rating" className="pt-2 w-[70%] lg:w-[40%]" />
              <div className="flex gap-x-3">
                <span
                  className={`${
                    saleItem.salePrice
                      ? "text-xs lg:text-lg text-gray-500 line-through"
                      : "text-xs lg:text-lg text-gray-500"
                  }`}
                >
                  Rs{saleItem.price}
                </span>
                {saleItem.salePrice && (
                  <span className="text-xs lg:text-lg font-semibold">
                    Rs{saleItem.salePrice}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div ref={loadMoreRef} className="flex flex-col items-center gap-3 pb-12">
        {isFetchingNextPage && (
          <p className="text-gray-600">Loading more books...</p>
        )}
        {hasNextPage && !isFetchingNextPage && (
          <button
            type="button"
            onClick={() => fetchNextPage()}
            className="rounded-lg bg-[#f4b230] px-6 py-3 font-semibold hover:bg-[#e5a51f]"
          >
            Load More Books
          </button>
        )}
        {!hasNextPage && filteredSaleCards.length > 0 && (
          <p className="text-gray-500">You have reached the end of this category.</p>
        )}
      </div>

      <Footer />
    </>
  );
}

export default ProductPage;
