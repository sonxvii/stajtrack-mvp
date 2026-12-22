
import React, { useState, useEffect } from "react";

import { Star, ChevronRight, Search, FunnelX, CircleCheck } from "lucide-react";

import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
    Combobox,
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxItem,
    ComboboxList,
    ComboboxValue,
    useComboboxAnchor,
} from "@/components/ui/combobox";

const defaultPositions = [
    "Backend",
    "Frontend",
    "Mobile",
    "SysEng",
    "1C / ERP",
    "DS / ML / AI",
    "DBA / DE / DWH",
    "QA",
    "Infra & DevOps",
    "SysAdmin / Support",
    "Аналитика",
    "Дизайн",
    "Менеджмент",
    "Другое",
];

const mockData = [
    {
        id: 1,
        notification: false,
        status: "Подано",
        company: "Яндекс",
        name: "Young & Yandex",
        opens: "01.11.2026",
        closes: "01.12.2026",
        requirements: "От 2-го курса",
        format: "Офис / Онлайн / Гибрид",
        formats_list: ["Офис", "Онлайн", "Гибрид"],
        directions_list: ["Backend", "Frontend"],
        hours: "20 / 30 / 40",
        duration: "6-9 месяцев",
        stages_list: ["ОНТ", "HR", "ТЕХ", "ИР"],
        stages: "ОНТ → HR → ТЕХ → ИР",
        salary: true,
        resume: true,
        cover_letter: false,
    },
    {
        id: 2,
        notification: false,
        status: "Подано",
        company: "Лаборатория Касперского",
        name: "SafeBoard",
        opens: "01.11.2026",
        closes: "01.12.2026",
        requirements: "От 2-го курса",
        format: "Офис / Онлайн / Гибрид",
        formats_list: ["Офис", "Онлайн", "Гибрид"],
        directions_list: ["QA", "Backend"],
        hours: "20 / 30 / 40",
        duration: "6-9 месяцев",
        stages_list: ["ОНТ", "HR", "ТЕХ", "ИР"],
        stages: "ОНТ → HR → ТЕХ → ИР",
        salary: true,
        resume: true,
        cover_letter: false,
    },
];

// Получение названий из связей Laravel
const getRelationNames = (value) => {
    if (!value) return [];

    const items = Array.isArray(value) ? value : [value];

    return items
        .map((item) =>
            typeof item === "object"
                ? item?.name ?? item?.title
                : item
        )
        .filter(Boolean);
};

// Приведение данных стажировки к единому формату
const normalizeInternship = (item) => {
    const condition = item.condition ?? item.conditions ?? {};

    const formats = getRelationNames(item.formats ?? item.format);
    const directions = getRelationNames(item.directions);

    const stages = getRelationNames(item.stages);

    const hoursMin = item.hours_min;
    const hoursMax = item.hours_max;

    let hours = item.hours ?? "";

    if (!hours && hoursMin != null && hoursMax != null) {
        hours =
            hoursMin === hoursMax
                ? String(hoursMin)
                : `${hoursMin}–${hoursMax}`;
    } else if (!hours && hoursMin != null) {
        hours = String(hoursMin);
    } else if (!hours && hoursMax != null) {
        hours = String(hoursMax);
    }

    return {
        ...item,

        company:
            typeof item.company === "object"
                ? item.company
                : item.company,

        name: item.name ?? item.title,

        formats: Array.isArray(item.formats)
            ? item.formats
            : formats.map((name) => ({ name })),

        format: formats.join(" / "),

        directions_list: directions,

        stages_list:
            Array.isArray(item.stages_list)
                ? item.stages_list
                : stages,

        hours,

        hours_min: hoursMin,
        hours_max: hoursMax,

        opens: item.opens ?? item.opens_at,
        closes: item.closes ?? item.closes_at,

        salary:
            condition.is_paid === true ||
            condition.is_paid === 1,

        resume:
            condition.resume_required === true ||
            condition.resume_required === 1,

        cover_letter:
            condition.cover_letter_required === true ||
            condition.cover_letter_required === 1,
    };
};

export default function Catalog({ internships, positions }) {
    const availablePositions =
        positions && positions.length > 0
            ? getRelationNames(positions)
            : defaultPositions;

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedFormats, setSelectedFormats] = useState([]);
    const [selectedHours, setSelectedHours] = useState([]);
    const [selectedPositions, setSelectedPositions] = useState([]);
    const [onlyFavorites, setOnlyFavorites] = useState(false);

    const [data, setData] = useState(
        (Array.isArray(internships) ? internships : mockData).map(
            normalizeInternship
        ),
    );

    useEffect(() => {
        if (Array.isArray(internships)) {
            setData(internships.map(normalizeInternship));
        }
    }, [internships]);

    const toggleFavorite = (id) => {
        setData((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, notification: !item.notification }
                    : item,
            ),
        );
    };

    const anchor = useComboboxAnchor();

    const resetFilters = () => {
        setSearchQuery("");
        setSelectedFormats([]);
        setSelectedHours([]);
        setSelectedPositions([]);
        setOnlyFavorites(false);
    };

    const filteredData = data.filter((item) => {
        const companyName =
            typeof item.company === "object"
                ? item.company?.name
                : item.company;

        const titleText = item.name ?? item.title;

        const query = searchQuery.trim().toLowerCase();

        const matchesSearch =
            !query ||
            titleText?.toLowerCase().includes(query) ||
            companyName?.toLowerCase().includes(query) ||
            item.requirements?.toLowerCase().includes(query);

        const matchesPosition =
            selectedPositions.length === 0 ||
            selectedPositions.some((pos) =>
                item.directions_list?.some(
                    (direction) =>
                        direction.toLowerCase() === pos.toLowerCase()
                )
            );

        const matchesFormat =
            selectedFormats.length === 0 ||
            selectedFormats.some((fmt) =>
                item.formats?.some((format) => {
                    const formatName =
                        typeof format === "object"
                            ? format?.name
                            : format;

                    return (
                        formatName?.toLowerCase() === fmt.toLowerCase()
                    );
                })
            );

        const matchesHours =
            selectedHours.length === 0 ||
            selectedHours.some((h) => {
                const selected = Number(h.replace("-hours", ""));

                if (
                    item.hours_min != null &&
                    item.hours_max != null
                ) {
                    return (
                        selected >= Number(item.hours_min) &&
                        selected <= Number(item.hours_max)
                    );
                }

                const numbers =
                    String(item.hours || "")
                        .match(/\d+/g)
                        ?.map(Number) ?? [];

                return numbers.includes(selected);
            });

        const matchesFavorite =
            !onlyFavorites || Boolean(item.notification);

        return (
            matchesSearch &&
            matchesPosition &&
            matchesFormat &&
            matchesHours &&
            matchesFavorite
        );
    });

    return (
        <div className="mx-auto py-10 px-3">
            <div className="flex flex-wrap items-center gap-3 mb-4">
                <ButtonGroup
                    className="flex items-center border rounded-md bg-background"
                    orientation="horizontal"
                >
                    <Input
                        placeholder="Поиск"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="border-0 min-w-72 shadow-none"
                    />
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Search"
                        className="shrink-0 bg-foreground"
                    >
                        <Search className="h-4 w-4" />
                    </Button>
                </ButtonGroup>

                <Combobox
                    multiple
                    autoHighlight
                    items={availablePositions}
                    value={selectedPositions}
                    onValueChange={setSelectedPositions}
                >
                    <ComboboxChips ref={anchor} className="min-w-56">
                        <ComboboxValue>
                            {(values) => (
                                <React.Fragment>
                                    {values.map((value) => (
                                        <ComboboxChip key={value}>
                                            {value}
                                        </ComboboxChip>
                                    ))}
                                    <ComboboxChipsInput placeholder="Позиция" />
                                </React.Fragment>
                            )}
                        </ComboboxValue>
                    </ComboboxChips>
                    <ComboboxContent anchor={anchor}>
                        <ComboboxEmpty>Ничего не найдено.</ComboboxEmpty>
                        <ComboboxList>
                            {(item) => (
                                <ComboboxItem key={item} value={item}>
                                    {item}
                                </ComboboxItem>
                            )}
                        </ComboboxList>
                    </ComboboxContent>
                </Combobox>

                <ToggleGroup
                    multiple
                    variant="outline"
                    value={selectedFormats}
                    spacing={0}
                    onValueChange={(value) => setSelectedFormats(value)}
                >
                    <ToggleGroupItem
                        value="Офис"
                        className="text-secondary h-10 bg-foreground hover:text-primary data-[state=on]:bg-foreground data-pressed:text-primary data-pressed:bg-background active:not-aria-[haspopup]:translate-y-px"
                    >
                        Офис
                    </ToggleGroupItem>
                    <ToggleGroupItem
                        value="Гибрид"
                        className="text-secondary h-10 bg-foreground hover:text-primary data-[state=on]:bg-foreground data-pressed:text-primary data-pressed:bg-background active:not-aria-[haspopup]:translate-y-px"
                    >
                        Гибрид
                    </ToggleGroupItem>
                    <ToggleGroupItem
                        value="Онлайн"
                        className="text-secondary h-10 bg-foreground hover:text-primary data-[state=on]:bg-foreground data-pressed:text-primary data-pressed:bg-background active:not-aria-[haspopup]:translate-y-px"
                    >
                        Онлайн
                    </ToggleGroupItem>
                </ToggleGroup>

                <ToggleGroup
                    multiple
                    variant="outline"
                    spacing={0}
                    value={selectedHours}
                    onValueChange={(value) => setSelectedHours(value)}
                >
                    <ToggleGroupItem value="20-hours" className="h-10 p-3">
                        20
                    </ToggleGroupItem>
                    <ToggleGroupItem value="30-hours" className="h-10 p-3">
                        30
                    </ToggleGroupItem>
                    <ToggleGroupItem value="40-hours" className="h-10 p-3">
                        40
                    </ToggleGroupItem>
                </ToggleGroup>

                <Button
                    variant="outline"
                    size="icon-sm"
                    onClick={resetFilters}
                    title="Сбросить фильтры"
                >
                    <FunnelX className="h-4 w-4" />
                </Button>

                <Button
                    variant={onlyFavorites ? "default" : "outline"}
                    size="icon-sm"
                    onClick={() => setOnlyFavorites((prev) => !prev)}
                    title="Только избранное"
                >
                    <Star
                        className={`h-4 w-4 ${
                            onlyFavorites ? "fill-current" : ""
                        }`}
                    />
                </Button>
            </div>

            {filteredData.length === 0 ? (
                <div className="py-12 text-center text-secondary">
                    Стажировки не найдены.
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredData.map((item) => {
                        const itemStages = Array.isArray(item.stages_list)
                            ? item.stages_list
                            : Array.isArray(item.stages)
                              ? item.stages.map((s) =>
                                    typeof s === "object" ? s.name : s,
                                )
                              : typeof item.stages === "string" &&
                                  item.stages.length > 0
                                ? item.stages.split("→").map((s) => s.trim())
                                : [];

                        return (
                            <Card key={item.id}>
                                <CardHeader>
                                    <CardTitle>
                                        {typeof item.company === "object"
                                            ? item.company?.name
                                            : item.company}
                                    </CardTitle>
                                    <CardDescription>
                                        <a
                                            href={item.source_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {item.name ?? item.title}
                                        </a>
                                    </CardDescription>

                                    <CardAction>
                                        <Button
                                            variant="ghost"
                                            size="icon-sm"
                                            onClick={() =>
                                                toggleFavorite(item.id)
                                            }
                                        >
                                            <Star
                                                className={`h-4 w-4 ${
                                                    item.notification
                                                        ? "fill-amber-400 text-amber-400"
                                                        : "text-secondary"
                                                }`}
                                            />
                                        </Button>
                                    </CardAction>
                                </CardHeader>

                                <CardContent className="flex flex-col gap-3">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="mono-sm text-secondary">
                                            ТРЕБОВАНИЯ
                                        </span>
                                        <span className="sans-md font-normal text-primary">
                                            {item.requirements || "—"}
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-0.5">
                                        <span className="mono-sm text-secondary">
                                            ФОРМАТ
                                        </span>
                                        <span className="sans-md font-normal text-primary">
                                            {Array.isArray(item.formats)
                                                ? item.formats
                                                      .map((f) =>
                                                          typeof f === "object"
                                                              ? f.name
                                                              : f,
                                                      )
                                                      .join(" / ") ||
                                                  "Не указан"
                                                : item.format || "—"}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="flex flex-col gap-0.5">
                                            <span className="mono-sm text-secondary">
                                                ОТКРЫТИЕ
                                            </span>
                                            <span className="sans-md font-normal text-primary">
                                                {item.opens || "—"}
                                            </span>
                                        </div>

                                        <div className="flex flex-col gap-0.5">
                                            <span className="mono-sm text-secondary">
                                                ЗАКРЫТИЕ
                                            </span>
                                            <span className="sans-md font-normal text-primary">
                                                {item.closes || "—"}
                                            </span>
                                        </div>

                                        <div className="flex flex-col gap-0.5">
                                            <span className="mono-sm text-secondary">
                                                ЧАСЫ
                                            </span>
                                            <span className="sans-md font-normal text-primary">
                                                {item.hours || "—"}
                                            </span>
                                        </div>

                                        <div className="flex flex-col gap-0.5">
                                            <span className="mono-sm text-secondary">
                                                ДЛИТЕЛЬНОСТЬ
                                            </span>
                                            <span className="sans-md font-normal text-primary">
                                                {item.duration || "—"}
                                            </span>
                                        </div>
                                    </div>

                                    {itemStages.length > 0 && (
                                        <div className="flex flex-col gap-0.5">
                                            <span className="mono-sm text-secondary">
                                                ПРОЦЕСС ПОДАЧИ
                                            </span>
                                            <div className="flex flex-wrap items-center gap-0.5">
                                                {itemStages.map(
                                                    (stage, index) => (
                                                        <React.Fragment
                                                            key={`${item.id}-${stage}-${index}`}
                                                        >
                                                            <span
                                                                tabIndex={0}
                                                                className="sans-sm cursor-pointer rounded-sm border bg-foreground px-1.5 py-0.5 text-primary transition-colors hover:border-primary"
                                                            >
                                                                {stage}
                                                            </span>
                                                            {index <
                                                                itemStages.length -
                                                                    1 && (
                                                                <ChevronRight className="size-3.5 text-secondary" />
                                                            )}
                                                        </React.Fragment>
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex flex-col gap-1.5">
                                        <span className="mono-sm text-secondary">
                                            УСЛОВИЯ
                                        </span>
                                        <div className="flex flex-col gap-1.5">
                                            {item.salary && (
                                                <div className="flex items-center gap-1.5">
                                                    <CircleCheck className="size-4 shrink-0 text-emerald-700" />
                                                    <span className="sans-md text-primary">
                                                        Зарплата
                                                    </span>
                                                </div>
                                            )}

                                            {item.resume && (
                                                <div className="flex items-center gap-1.5">
                                                    <CircleCheck className="size-4 shrink-0 text-emerald-700" />
                                                    <span className="sans-md text-primary">
                                                        Резюме
                                                    </span>
                                                </div>
                                            )}

                                            {item.cover_letter && (
                                                <div className="flex items-center gap-1.5">
                                                    <CircleCheck className="size-4 shrink-0 text-emerald-700" />
                                                    <span className="sans-md text-primary">
                                                        Сопроводительное письмо
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>

                                <CardFooter className="text-xs text-secondary">
                                    В разработке
                                </CardFooter>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
