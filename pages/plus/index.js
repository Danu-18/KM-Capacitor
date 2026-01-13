import { useEffect, useState } from "react";
import React from 'react';
import DashboardLayout from "../../layouts/dashboard"; // Ensure this matches your actual path
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = [
    'Unlock visual learning',
    'Earn silver coins at 2X rate',
    'Earn silver coins at 2X rate',
    'Earn silver coins at 2X rate',
];

// Animation Component
export function BenefitItem({ text, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="flex items-center gap-4 py-2"
        >
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#00c896] flex items-center justify-center">
                {/* Icon is dark to contrast against the green circle */}
                <Check className="w-4 h-4 text-[#1E1E1E]" strokeWidth={3} />
            </div>
            {/* FIX 1: Text Color 
               - Light Mode: text-gray-700 
               - Dark Mode: text-white/90 
            */}
            <span className="text-gray-700 dark:text-white/90 text-base md:text-lg font-medium transition-colors">
                {text}
            </span>
        </motion.div>
    );
}

export default function PlusPage() {
    return (
        /* FIX 2: Main Background 
           - Light Mode: bg-gray-50
           - Dark Mode: bg-[#121212] (Your original dark color)
        */
        <div className="min-h-screen bg-gray-50 dark:bg-[#121212] flex items-center justify-center p-4 md:p-8 transition-colors duration-300">
            <div className="w-full max-w-md md:max-w-2xl lg:max-w-6xl">
                
                {/* FIX 3: Card Background
                   - Light Mode: bg-white + border
                   - Dark Mode: bg-[#1E1E1E] (Your original card color) + no border
                */ }
                <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl shadow-xl dark:shadow-2xl overflow-hidden transition-colors duration-300 border border-gray-100 dark:border-none">
                    <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
                        
                        {/* Illustration */}
                        <div className="py-8 lg:py-12 flex justify-center lg:justify-end px-6 lg:px-12 bg-gray-50 dark:bg-transparent transition-colors">
                            <img
                                src="/images/Frame.png"
                                alt="Subscription benefits illustration"
                                className="w-56 md:w-72 lg:w-80 h-auto"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                            />
                        </div>

                        {/* Content */}
                        <div className="px-6 pb-8 lg:py-12 lg:pr-12">
                            {/* FIX 4: Heading Color */}
                            <h2 className="text-gray-900 dark:text-white text-xl md:text-2xl lg:text-3xl font-semibold mb-6 lg:mb-8 transition-colors">
                                Get KarMuqabla PLUS
                            </h2>

                            {/* Benefits List */}
                            <div className="space-y-2 mb-8 lg:mb-10">
                                {benefits.map((benefit, index) => (
                                    <BenefitItem key={index} text={benefit} index={index} />
                                ))}
                            </div>

                            {/* CTA Button */}
                            <button className="w-full bg-[#00c896] hover:bg-[#00d9a3] text-white font-semibold py-4 md:py-5 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] mb-4 text-base md:text-lg shadow-lg shadow-[#00c896]/20">
                                Get Subscription
                            </button>

                            {/* Secondary Link */}
                            <div className="text-center lg:text-left">
                                {/* FIX 5: Helper Text Color */}
                                <p className="text-gray-500 dark:text-white/50 text-sm md:text-base mb-2 transition-colors">
                                    Have questions about the subscription?
                                </p>
                                <button className="text-gray-900 dark:text-white/90 text-sm md:text-base font-medium hover:underline transition-all">
                                    Talk to our experts
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

PlusPage.getLayout = function getLayout(page) {
    return <DashboardLayout>{page}</DashboardLayout>;
};