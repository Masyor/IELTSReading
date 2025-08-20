export const testData = {
    "id": "reading_test_1",
    "name": "IELTS Reading Test 1 - The History of Timekeeping",
    "data": {
        "passages": {
            "section1": "The measurement of time has been a fundamental human pursuit for millennia. Early civilizations relied on natural cycles—the sun's position, the moon's phases, and the changing seasons—to mark the passage of time. Sundials were among the first man-made devices, using a gnomon's shadow to track solar time. However, their reliance on sunlight made them useless at night or on cloudy days. To overcome this, ancient Egyptians and Mesopotamians developed water clocks, or clepsydras. These devices worked by a regulated flow of water from one vessel to another, a method that provided a more consistent, albeit still imprecise, measure of time regardless of weather. The invention of the hourglass, which used sand, offered a portable and simple alternative, though it was only suitable for measuring fixed intervals.",
            "section2": "The mechanical clock emerged in Europe in the 14th century. Early clocks were complex, weight-driven machines often found in church towers and city halls. Their primary purpose was to ring bells at specific hours to organize daily life. Precision was not their strong suit, and they often gained or lost a considerable amount of time each day. A major breakthrough came in 1656 when Christiaan Huygens invented the pendulum clock, which was far more accurate. The pendulum's predictable swing, governed by gravity, provided a reliable and consistent oscillation. This innovation was so successful that it became the standard for precision timekeeping for nearly 300 years, drastically improving the accuracy of clocks and watches.",
            "section3": "The quest for greater precision continued, driven by the needs of global navigation. Sailors required accurate clocks to determine their longitude at sea, a challenge that had led to countless shipwrecks. The British Parliament even offered a substantial prize for a practical solution. John Harrison, an English clockmaker, spent decades perfecting a series of marine chronometers that were resistant to the motion of a ship and changes in temperature and humidity. His fourth chronometer, H4, proved to be astoundingly accurate on a transatlantic voyage in the 1760s. This invention not only saved lives but also enabled a new era of global exploration and trade. In the 20th century, the quartz clock, relying on the piezoelectric effect of a quartz crystal, and later the atomic clock, based on the vibrations of atoms, would take timekeeping to unprecedented levels of accuracy, paving the way for modern technology, including GPS."
        },
        "questions": [
            // Section 1: Questions 1-13
            { "section": 1, "type": "instruction", "text": "Questions 1-4: Do the following statements agree with the information given in Reading Passage 1? Write TRUE, FALSE, or NOT GIVEN." },
            { "section": 1, "id": 1, "type": "true_false_not_given", "text": "The first method of timekeeping involved mechanical devices.", "correct_answer": "False" },
            { "section": 1, "id": 2, "type": "true_false_not_given", "text": "Sundials could not be used during the night.", "correct_answer": "True" },
            { "section": 1, "id": 3, "type": "true_false_not_given", "text": "Clepsydras were invented in ancient Egypt.", "correct_answer": "Not Given" },
            { "section": 1, "id": 4, "type": "true_false_not_given", "text": "Hourglasses were widely used for navigating ships.", "correct_answer": "Not Given" },
            
            { "section": 1, "type": "instruction", "text": "Questions 5-7: Complete the sentences below. Write ONE WORD ONLY from the passage for each answer." },
            { "section": 1, "id": 5, "type": "sentence_completion", "text": "The earliest civilizations used natural cycles like the sun and moon to measure the passage of ____.", "correct_answer": "time" },
            { "section": 1, "id": 6, "type": "sentence_completion", "text": "The main problem with sundials was their reliance on ____.", "correct_answer": "sunlight" },
            { "section": 1, "id": 7, "type": "flowchart_completion", "text": "Natural Cycles → Sundials → ____ → Hourglass", "correct_answer": "Water Clocks" },
            
            { "section": 1, "type": "instruction", "text": "Questions 8-9: Choose the correct letter, A, B, or C." },
            { "section": 1, "id": 8, "type": "multiple_choice", "text": "What was the main disadvantage of a clepsydra?", "options": ["It was imprecise", "It only worked at night", "It was not portable", "It used too much water"], "correct_answer": "It was imprecise" },
            { "section": 1, "id": 9, "type": "multiple_choice", "text": "An hourglass was limited because it could only measure ____.", "options": ["time at night", "specific intervals", "solar time", "weather changes"], "correct_answer": "specific intervals" },

            { "section": 1, "type": "instruction", "text": "Questions 10-13: Which paragraph contains the following information?" },
            { "section": 1, "id": 10, "type": "matching_information", "text": "a description of a timekeeping device that was portable", "options": ["Paragraph 1", "Paragraph 2", "Paragraph 3"], "correct_answer": "Paragraph 1" },
            { "section": 1, "id": 11, "type": "matching_information", "text": "the reason for the need for accurate clocks at sea", "options": ["Paragraph 1", "Paragraph 2", "Paragraph 3"], "correct_answer": "Paragraph 3" },
            { "section": 1, "id": 12, "type": "matching_information", "text": "the name of the first man-made timekeeping device", "options": ["Paragraph 1", "Paragraph 2", "Paragraph 3"], "correct_answer": "Paragraph 1" },
            { "section": 1, "id": 13, "type": "matching_information", "text": "a mention of the invention of a more accurate clock for watches", "options": ["Paragraph 1", "Paragraph 2", "Paragraph 3"], "correct_answer": "Paragraph 2" },


            // Section 2: Questions 14-27
            { "section": 2, "type": "instruction", "text": "Questions 14-15: Choose the correct letter, A, B, or C." },
            { "section": 2, "id": 14, "type": "multiple_choice", "text": "What was the primary function of early mechanical clocks?", "options": ["To assist with navigation", "To measure short intervals", "To organize daily life by ringing bells", "To be a status symbol"], "correct_answer": "To organize daily life by ringing bells" },
            { "section": 2, "id": 15, "type": "multiple_choice", "text": "What major breakthrough in timekeeping occurred in 1656?", "options": ["The invention of the atomic clock", "The development of the marine chronometer", "The invention of the pendulum clock", "The first public clock tower"], "correct_answer": "The invention of the pendulum clock" },

            { "section": 2, "type": "instruction", "text": "Questions 16-18: Complete the summary below. Write ONE WORD ONLY from the passage for each answer." },
            { "section": 2, "id": 16, "type": "summary_completion", "text": "Early mechanical clocks were not accurate and often ____ or lost time.", "correct_answer": "gained" },
            { "section": 2, "id": 17, "type": "summary_completion", "text": "The pendulum clock was far more accurate because it relied on the ____ of its pendulum.", "correct_answer": "swing" },
            { "section": 2, "id": 18, "type": "summary_completion", "text": "Christiaan Huygens's innovation made timekeeping far more ____.", "correct_answer": "precise" },
            
            { "section": 2, "type": "instruction", "text": "Questions 19-20: Complete the sentences below. Write ONE WORD ONLY from the passage for each answer." },
            { "section": 2, "id": 19, "type": "sentence_completion", "text": "The pendulum's movement was consistent because it was governed by ____.", "correct_answer": "gravity" },
            { "section": 2, "id": 20, "type": "sentence_completion", "text": "Early mechanical clocks were often found in ____ and city halls.", "correct_answer": "church towers" },
            
            { "section": 2, "type": "instruction", "text": "Questions 21-23: Do the following statements agree with the information given in Reading Passage 2? Write TRUE, FALSE, or NOT GIVEN." },
            { "section": 2, "id": 21, "type": "true_false_not_given", "text": "Huygens's pendulum clock was the first accurate clock ever made.", "correct_answer": "Not Given" },
            { "section": 2, "id": 22, "type": "true_false_not_given", "text": "Mechanical clocks were first invented for scientific purposes.", "correct_answer": "False" },
            { "section": 2, "id": 23, "type": "true_false_not_given", "text": "The pendulum clock remained the most accurate type of clock for centuries.", "correct_answer": "True" },
            
            { "section": 2, "type": "instruction", "text": "Questions 24-27: Match the headings with the information provided below." },
            { "section": 2, "id": 24, "type": "matching_headings", "text": "What was the primary drawback of early mechanical clocks?", "options": ["imprecision", "cost", "size"], "correct_answer": "imprecision" },
            { "section": 2, "id": 25, "type": "matching_headings", "text": "Which invention dramatically improved the accuracy of timekeeping?", "options": ["sundial", "pendulum clock", "water clock"], "correct_answer": "pendulum clock" },
            { "section": 2, "id": 26, "type": "matching_headings", "text": "Who was the inventor of the pendulum clock?", "options": ["Karl von Drais", "Christiaan Huygens", "John Harrison"], "correct_answer": "Christiaan Huygens" },
            { "section": 2, "id": 27, "type": "matching_headings", "text": "Which clock was used to organize daily life?", "options": ["mechanical clock", "pendulum clock", "sundial"], "correct_answer": "mechanical clock" },

            // Section 3: Questions 28-40
            { "section": 3, "type": "instruction", "text": "Questions 28-31: Answer the questions below. Write NO MORE THAN TWO WORDS from the passage for each answer." },
            { "section": 3, "id": 28, "type": "short_answer", "text": "What specific challenge did sailors face that required accurate clocks?", "correct_answer": "determining longitude" },
            { "section": 3, "id": 29, "type": "short_answer", "text": "Which country's parliament offered a prize for a timekeeping solution?", "correct_answer": "British" },
            { "section": 3, "id": 30, "type": "short_answer", "text": "What was the name of the series of clocks invented by John Harrison?", "correct_answer": "marine chronometers" },
            { "section": 3, "id": 31, "type": "short_answer", "text": "What type of clock was based on the vibrations of atoms?", "correct_answer": "atomic clock" },

            { "section": 3, "type": "instruction", "text": "Questions 32-34: Complete the table below. Write NO MORE THAN ONE WORD AND/OR A NUMBER from the passage for each answer." },
            { "section": 3, "id": 32, "type": "table_completion", "text": "Complete the table below about John Harrison's chronometers.",
              "headers": ["Invention", "Features", "Accuracy Test"],
              "cells": [
                { "text": "H4 Chronometer", "type": "text" },
                { "type": "input", "id": 1, "correct_answer": "temperature and humidity" },
                { "type": "input", "id": 2, "correct_answer": "transatlantic voyage" }
              ]
            },
            
            { "section": 3, "type": "instruction", "text": "Questions 35-36: Do the following statements agree with the information given in Reading Passage 3? Write TRUE, FALSE, or NOT GIVEN." },
            { "section": 3, "id": 35, "type": "true_false_not_given", "text": "The marine chronometer, H4, was a perfect invention and never failed.", "correct_answer": "False" },
            { "section": 3, "id": 36, "type": "true_false_not_given", "text": "John Harrison received the prize offered by the British Parliament without any dispute.", "correct_answer": "Not Given" },

            { "section": 3, "type": "instruction", "text": "Questions 37-38: Complete the sentences below. Write ONE WORD ONLY from the passage for each answer." },
            { "section": 3, "id": 37, "type": "sentence_completion", "text": "The piezoelectric effect of a quartz crystal is used to power the ____ clock.", "correct_answer": "quartz" },
            { "section": 3, "id": 38, "type": "sentence_completion", "text": "The development of accurate marine chronometers helped to save many ____ at sea.", "correct_answer": "lives" },
            
            { "section": 3, "type": "instruction", "text": "Questions 39-40: Choose the correct letter, A, B, or C." },
            { "section": 3, "id": 39, "type": "multiple_choice", "text": "What two factors made H4's design particularly effective for use at sea?", "options": ["It used a pendulum and was small", "It was resistant to motion and temperature changes", "It ran on electricity and was waterproof", "It was easy to use and inexpensive"], "correct_answer": "It was resistant to motion and temperature changes" },
            { "section": 3, "id": 40, "type": "multiple_choice", "text": "Which modern technology relies on the accuracy of atomic clocks?", "options": ["Cell phones", "GPS", "Digital cameras", "The Internet"], "correct_answer": "GPS" }
        ]
    }
};